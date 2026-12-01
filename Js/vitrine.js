(function () {
  'use strict';

  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const TIPO_LABEL = {
    exposicao: 'Exposição',
    teatro: 'Teatro',
    cinema: 'Cinema',
    evento: 'Evento',
    educativo: 'Educativo'
  };

  const LOCAL_LABEL = {
    historico: 'Prédio Histórico',
    anexo: 'Espaço Anexo',
    teatro: 'Teatro CCBB',
    cinema: 'Cinema CCBB',
    varios: 'Vários espaços'
  };

  const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  const SVG_ARTE = {
    marlene: `
      <svg class="ccbb-expo-card__svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <path d="M20 70 C55 20, 105 120, 145 55 C165 25, 190 45, 205 70" stroke="currentColor" stroke-width="1.4" opacity="0.85"/>
        <path d="M20 88 C65 40, 105 130, 155 68 C175 45, 195 62, 205 84" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/>
        <circle cx="110" cy="70" r="38" stroke="currentColor" stroke-width="1" opacity="0.38"/>
        <circle cx="110" cy="70" r="18" stroke="currentColor" stroke-width="1.2" opacity="0.72"/>
      </svg>`,
    fause: `
      <svg class="ccbb-expo-card__svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <rect x="48" y="22" width="124" height="96" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
        <rect x="68" y="36" width="84" height="68" stroke="currentColor" stroke-width="1.4" opacity="0.85"/>
        <line x1="30" y1="70" x2="190" y2="70" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity="0.55"/>
        <circle cx="110" cy="70" r="10" stroke="currentColor" stroke-width="1.5"/>
      </svg>`,
    principio: `
      <svg class="ccbb-expo-card__svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <path d="M45 112 A65 65 0 0 1 175 112" stroke="currentColor" stroke-width="1.4" opacity="0.85"/>
        <path d="M68 112 A42 42 0 0 1 152 112" stroke="currentColor" stroke-width="1" opacity="0.55"/>
        <line x1="30" y1="112" x2="190" y2="112" stroke="currentColor" stroke-width="1.2" opacity="0.75"/>
        <circle cx="110" cy="54" r="7" fill="currentColor" opacity="0.75"/>
      </svg>`,
    'cinema-it': `
      <svg class="ccbb-expo-card__svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <circle cx="82" cy="70" r="34" stroke="currentColor" stroke-width="1.4" opacity="0.8"/>
        <circle cx="138" cy="70" r="34" stroke="currentColor" stroke-width="1.4" opacity="0.55"/>
        <circle cx="82" cy="70" r="8" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="138" cy="70" r="8" stroke="currentColor" stroke-width="1.4"/>
      </svg>`,
    ocupacao: `
      <svg class="ccbb-expo-card__svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <polygon points="110,18 165,112 55,112" stroke="currentColor" stroke-width="1.4" opacity="0.85"/>
        <polygon points="110,42 146,104 74,104" stroke="currentColor" stroke-width="1" opacity="0.55"/>
        <circle cx="110" cy="84" r="10" stroke="currentColor" stroke-width="1.3"/>
      </svg>`,
    educativo: `
      <svg class="ccbb-expo-card__svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <circle cx="76" cy="64" r="24" stroke="currentColor" stroke-width="1.3" opacity="0.8"/>
        <circle cx="118" cy="78" r="28" stroke="currentColor" stroke-width="1.3" opacity="0.6"/>
        <circle cx="148" cy="52" r="16" stroke="currentColor" stroke-width="1.3" opacity="0.85"/>
      </svg>`
  };

  function formatarData(iso) {
    if (!iso) return null;
    const partes = iso.split('-');
    if (partes.length !== 3) return iso;
    const ano = partes[0];
    const mes = MESES[parseInt(partes[1], 10) - 1] || partes[1];
    const dia = parseInt(partes[2], 10);
    return `${dia} ${mes} ${ano}`;
  }

  function formatarPeriodo(atracao) {
    if (atracao.permanente || (!atracao.inicio && !atracao.fim)) {
      return 'Programação permanente';
    }
    const ini = formatarData(atracao.inicio);
    const fim = formatarData(atracao.fim);
    if (ini && fim) return `${ini} — ${fim}`;
    return ini || fim || 'Consultar datas';
  }

  function formatarClassificacao(valor) {
    if (!valor) return 'Livre';
    if (valor.toUpperCase() === 'L' || valor.toLowerCase() === 'livre') return 'Livre';
    if (/^\d+$/.test(valor)) return `${valor} anos`;
    return valor;
  }

  function correspondeFiltro(atracao, filtro) {
    if (filtro === 'todas') return true;
    if (filtro === 'exposicao') return atracao.tipo === 'exposicao';
    if (filtro === 'palco-tela') return atracao.tipo === 'teatro' || atracao.tipo === 'cinema';
    if (filtro === 'educativo-evento') return atracao.tipo === 'educativo' || atracao.tipo === 'evento';
    return true;
  }

  function obterAtracoes() {
    if (typeof dados !== 'undefined' && Array.isArray(dados.atracoes)) {
      return dados.atracoes;
    }
    return [];
  }

  const dom = {
    section: document.getElementById('vitrine-section'),
    grid: document.getElementById('vitrine-grid'),
    tabsWrap: document.querySelector('.ccbb-vitrine__tabs'),
    tabs: Array.from(document.querySelectorAll('.ccbb-vitrine__tab')),
    indicator: document.querySelector('.ccbb-vitrine__tab-indicator'),
    countLabel: document.getElementById('vitrine-count-label'),
    modal: document.getElementById('ccbb-expo-modal'),
    modalBody: document.getElementById('expo-modal-body')
  };

  if (!dom.section || !dom.grid) return;

  let filtroAtual = 'todas';
  let ultimoFocoAntesModal = null;

  function atualizarIndicadorAba(abaAtiva) {
    if (!dom.indicator || !abaAtiva) return;
    dom.indicator.style.width = `${abaAtiva.offsetWidth}px`;
    dom.indicator.style.transform = `translateX(${abaAtiva.offsetLeft - 5}px)`;
  }

  function atualizarContadores(atracoes) {
    const filtros = ['todas', 'exposicao', 'palco-tela', 'educativo-evento'];
    filtros.forEach((filtro) => {
      const el = document.querySelector(`[data-count="${filtro}"]`);
      if (el) {
        el.textContent = String(atracoes.filter((a) => correspondeFiltro(a, filtro)).length);
      }
    });
  }

  function criarCardHTML(atracao, index, destaque) {
    const tipoLabel = TIPO_LABEL[atracao.tipo] || 'Programação';
    const localLabel = LOCAL_LABEL[atracao.localId] || 'CCBB São Paulo';
    const periodo = formatarPeriodo(atracao);
    const classificacao = formatarClassificacao(atracao.classificacao);
    const arte = SVG_ARTE[atracao.id] || SVG_ARTE.marlene;
    const gratuito = Array.isArray(atracao.ingressos) && atracao.ingressos.some((i) => i.includes('gratuito'));
    const midiaHTML = atracao.imagem
      ? `<img class="ccbb-expo-card__img" src="${atracao.imagem}" alt="${atracao.titulo}" loading="lazy" decoding="async">`
      : arte;

    return `
      <article class="ccbb-expo-card ${destaque ? 'ccbb-expo-card--featured' : ''}" style="--card-index: ${index};" data-id="${atracao.id}">
        <div class="ccbb-expo-card__media">
          <div class="ccbb-expo-card__artwork" data-theme="${atracao.id}">
            ${midiaHTML}
          </div>

          <span class="ccbb-expo-card__corner ccbb-expo-card__corner--tl" aria-hidden="true"></span>
          <span class="ccbb-expo-card__corner ccbb-expo-card__corner--tr" aria-hidden="true"></span>
          <span class="ccbb-expo-card__corner ccbb-expo-card__corner--bl" aria-hidden="true"></span>
          <span class="ccbb-expo-card__corner ccbb-expo-card__corner--br" aria-hidden="true"></span>

          <div class="ccbb-expo-card__badges">
            <span class="ccbb-expo-card__badge ccbb-expo-card__badge--tipo">${tipoLabel}</span>
            ${destaque
        ? '<span class="ccbb-expo-card__badge ccbb-expo-card__badge--featured">Em destaque</span>'
        : gratuito
          ? '<span class="ccbb-expo-card__badge ccbb-expo-card__badge--status">Gratuito</span>'
          : ''}
          </div>

          <div class="ccbb-expo-card__curtain" aria-hidden="true">
            <span>${localLabel}</span>
            <span>Classificação: ${classificacao}</span>
          </div>
        </div>

        <div class="ccbb-expo-card__body">
          <div>
            <div class="ccbb-expo-card__period">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" stroke-width="1.4"/>
                <path d="M5 1.5v3M11 1.5v3M2 6.5h12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
              </svg>
              <span>${periodo}</span>
            </div>
            <h3 class="ccbb-expo-card__title">${atracao.titulo}</h3>
          </div>

          <p class="ccbb-expo-card__desc">${atracao.descricao}</p>

          <div class="ccbb-expo-card__meta">
            <span class="ccbb-expo-card__place">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 14s5-4.4 5-8A5 5 0 1 0 3 6c0 3.6 5 8 5 8Z" stroke="currentColor" stroke-width="1.4"/>
                <circle cx="8" cy="6" r="1.6" stroke="currentColor" stroke-width="1.3"/>
              </svg>
              ${localLabel}
            </span>
            <span>${classificacao}</span>
          </div>

          <div class="ccbb-expo-card__actions">
            <button type="button" class="ccbb-expo-card__btn ccbb-expo-card__btn--primary" data-open-modal="${atracao.id}">
              <span>Ver detalhes</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <a href="ingressos.html?atracao=${encodeURIComponent(atracao.id)}" class="ccbb-expo-card__btn ccbb-expo-card__btn--ghost">
              Ver ingressos
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function vincularInteracaoCards() {
    const cards = dom.grid.querySelectorAll('.ccbb-expo-card');
    cards.forEach((card) => {
      const btnModal = card.querySelector('[data-open-modal]');
      if (btnModal) {
        btnModal.addEventListener('click', () => {
          abrirModal(btnModal.getAttribute('data-open-modal'), btnModal);
        });
      }
    });
  }

  function renderizarCards(filtro) {
    const todas = obterAtracoes();
    const filtradas = todas.filter((a) => correspondeFiltro(a, filtro));

    if (dom.countLabel) {
      const total = filtradas.length;
      dom.countLabel.textContent = total === 1
        ? 'Exibindo 1 atração em cartaz'
        : `Exibindo ${total} atrações em cartaz`;
    }

    dom.grid.innerHTML = filtradas
      .map((atracao, idx) => criarCardHTML(atracao, idx, idx === 0 && filtradas.length > 2))
      .join('');

    vincularInteracaoCards();
  }

  function abrirModal(id, triggerEl) {
    const atracao = obterAtracoes().find((a) => a.id === id);
    if (!atracao || !dom.modal || !dom.modalBody) return;

    ultimoFocoAntesModal = triggerEl || document.activeElement;

    const tipoLabel = TIPO_LABEL[atracao.tipo] || 'Programação';
    const localLabel = LOCAL_LABEL[atracao.localId] || 'CCBB São Paulo';
    const periodo = formatarPeriodo(atracao);
    const classificacao = formatarClassificacao(atracao.classificacao);

    dom.modalBody.innerHTML = `
      ${atracao.imagem ? `
        <div class="ccbb-expo-modal__media">
          <img src="${atracao.imagem}" alt="${atracao.titulo}" loading="eager">
        </div>
      ` : ''}
      <span class="ccbb-expo-modal__kicker">${tipoLabel} • CCBB São Paulo</span>
      <h3 class="ccbb-expo-modal__title" id="expo-modal-title">${atracao.titulo}</h3>
      <p class="ccbb-expo-modal__desc">${atracao.descricao}</p>

      <div class="ccbb-expo-modal__grid">
        <div class="ccbb-expo-modal__info">
          <strong>Período</strong>
          <span>${periodo}</span>
        </div>
        <div class="ccbb-expo-modal__info">
          <strong>Espaço</strong>
          <span>${localLabel}</span>
        </div>
        <div class="ccbb-expo-modal__info">
          <strong>Classificação</strong>
          <span>${classificacao}</span>
        </div>
        <div class="ccbb-expo-modal__info">
          <strong>Horário do CCBB</strong>
          <span>Quarta a segunda, 9h às 20h</span>
        </div>
      </div>

      <div class="ccbb-expo-modal__actions">
        <a href="ingressos.html?atracao=${encodeURIComponent(atracao.id)}" class="ccbb-vitrine__cta-all">
          <span>Adquirir ingressos</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>
    `;

    dom.modal.hidden = false;
    document.body.style.overflow = 'hidden';

    const closeBtn = dom.modal.querySelector('.ccbb-expo-modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function fecharModal() {
    if (!dom.modal || dom.modal.hidden) return;
    dom.modal.hidden = true;
    document.body.style.overflow = '';
    if (ultimoFocoAntesModal && typeof ultimoFocoAntesModal.focus === 'function') {
      ultimoFocoAntesModal.focus();
    }
  }

  function iniciarScrollReveal() {
    const alvos = dom.section.querySelectorAll('[data-reveal]');
    if (!alvos.length) return;

    if (reduzMovimento || !('IntersectionObserver' in window)) {
      alvos.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    alvos.forEach((el) => observer.observe(el));
  }

  function iniciarEventos() {
    dom.tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const novoFiltro = tab.getAttribute('data-filter');
        if (!novoFiltro || novoFiltro === filtroAtual) return;

        filtroAtual = novoFiltro;
        dom.tabs.forEach((t) => {
          const ativo = t === tab;
          t.classList.toggle('is-active', ativo);
          t.setAttribute('aria-selected', ativo ? 'true' : 'false');
        });

        atualizarIndicadorAba(tab);
        renderizarCards(filtroAtual);
      });
    });

    if (dom.modal) {
      dom.modal.querySelectorAll('[data-modal-close]').forEach((el) => {
        el.addEventListener('click', fecharModal);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') fecharModal();
    });

    window.addEventListener('resize', () => {
      const abaAtiva = dom.tabs.find((t) => t.classList.contains('is-active'));
      atualizarIndicadorAba(abaAtiva);
    });
  }

  function init() {
    const atracoes = obterAtracoes();
    atualizarContadores(atracoes);
    renderizarCards(filtroAtual);
    iniciarEventos();
    iniciarScrollReveal();

    requestAnimationFrame(() => {
      const abaAtiva = dom.tabs.find((t) => t.classList.contains('is-active'));
      atualizarIndicadorAba(abaAtiva);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();