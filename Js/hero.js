(function () {
  'use strict';

  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ponteiroFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let tituloVisivel = false;
  let animacaoConcluida = false;
  let loopAtivo = false;
  let autoScrollExecutado = false;
  let usuarioRolouManual = false;
  let heroVisivel = true;
  let timerBotao = null;
  let scrollBehaviorOriginal = null;

  let alvoX = 0;
  let alvoY = 0;
  let atualX = 0;
  let atualY = 0;
  let rafParallax = null;
  let rafScroll = null;

  const dom = {
    header: document.getElementById('ccbb-header'),
    journey: document.getElementById('hero-section'),
    flowVideo: document.getElementById('ccbb-flow-video'),
    loopVideo: document.getElementById('ccbb-loop-video'),
    layer: document.querySelector('.ccbb-chapter-layer'),
    headerDot: document.getElementById('ccbb-header-dot'),
    headerHours: document.getElementById('ccbb-header-hours'),
    menuBtn: document.getElementById('ccbb-menu-btn'),
    mobileSheet: document.getElementById('ccbb-mobile-sheet')
  };

  

  function atualizarHorarioOficial() {
    const agora = new Date();
    const dia = agora.getDay();
    const hora = agora.getHours();

    let texto = 'Quarta a segunda, 9h às 20h';
    let aberto = false;

    if (dia === 2) {
      texto = 'Fechado hoje (terça), abre quarta às 9h';
    } else if (hora >= 9 && hora < 20) {
      texto = 'Aberto agora, até às 20h';
      aberto = true;
    } else if (hora >= 20) {
      texto = dia === 1 ? 'Fechado agora, abre quarta às 9h' : 'Fechado agora, abre amanhã às 9h';
    } else {
      texto = 'Abre hoje às 9h (até às 20h)';
    }

    if (dom.headerHours) dom.headerHours.textContent = texto;
    if (dom.headerDot) dom.headerDot.classList.toggle('is-closed', !aberto);
  }

  function mostrarTitulo() {
    if (tituloVisivel || !dom.journey) return;
    tituloVisivel = true;
    dom.journey.classList.add('is-title-visible');

    if (!animacaoConcluida && !timerBotao) {
      timerBotao = setTimeout(concluirAnimacao, 1500);
    }
  }

  function concluirAnimacao() {
    mostrarTitulo();
    if (timerBotao) {
      clearTimeout(timerBotao);
      timerBotao = null;
    }
    if (animacaoConcluida || !dom.journey) return;
    animacaoConcluida = true;
    dom.journey.classList.add('is-ended');
  }

  function cancelarRolagemSuave() {
    if (rafScroll) {
      cancelAnimationFrame(rafScroll);
      rafScroll = null;
    }
    if (scrollBehaviorOriginal !== null) {
      document.documentElement.style.scrollBehavior = scrollBehaviorOriginal;
      scrollBehaviorOriginal = null;
    }
  }

  function rolarSuavementeLento(alvoY, duracao) {
    cancelarRolagemSuave();
    const inicioY = window.scrollY;
    const distancia = alvoY - inicioY;
    if (Math.abs(distancia) < 2) return;
    scrollBehaviorOriginal = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    let tempoInicio = null;

    function animacao(tempoAtual) {
      if (!tempoInicio) tempoInicio = tempoAtual;
      const decorrido = tempoAtual - tempoInicio;
      const progresso = Math.min(decorrido / duracao, 1);
      const ease = progresso < 0.5
        ? 4 * progresso * progresso * progresso
        : 1 - Math.pow(-2 * progresso + 2, 3) / 2;

      window.scrollTo(0, inicioY + distancia * ease);

      if (progresso < 1) {
        rafScroll = requestAnimationFrame(animacao);
      } else {
        rafScroll = null;
        cancelarRolagemSuave();
      }
    }

    rafScroll = requestAnimationFrame(animacao);
  }

  function obterDestinoSecao(secao) {
    if (!secao || secao.id === 'hero-section' || secao.id === 'top') return 0;
    const headerH = dom.header ? dom.header.getBoundingClientRect().height : 76;
    return Math.max(0, Math.ceil(secao.getBoundingClientRect().top + window.scrollY - headerH));
  }

  function direcionarParaSecaoAbaixo() {
    if (autoScrollExecutado || reduzMovimento || usuarioRolouManual) return;
    if (window.scrollY > 40) return;
    if (dom.mobileSheet && !dom.mobileSheet.hidden) return;

    const proximaSecao = document.getElementById('vitrine-section') || (dom.journey ? dom.journey.nextElementSibling : null);
    if (!proximaSecao) return;

    autoScrollExecutado = true;
    rolarSuavementeLento(obterDestinoSecao(proximaSecao), 1800);
  }

  function iniciarLoopRotunda() {
    concluirAnimacao();
    if (loopAtivo || !dom.journey) return;
    loopAtivo = true;
    dom.journey.classList.add('is-video-finished');

    if (reduzMovimento || !dom.loopVideo) return;

    dom.loopVideo.currentTime = 0;
    dom.loopVideo.play().then(() => {
      dom.journey.classList.add('is-looping');
    }).catch(() => {});

    const duracaoMs = Math.round(((dom.loopVideo.duration && isFinite(dom.loopVideo.duration) && dom.loopVideo.duration > 5) ? dom.loopVideo.duration : 15.03) * 1000);
    setTimeout(direcionarParaSecaoAbaixo, duracaoMs);
  }

  function configurarAnimacaoCompleta() {
    if (!dom.flowVideo) {
      iniciarLoopRotunda();
      return;
    }

    if (reduzMovimento) {
      dom.flowVideo.removeAttribute('autoplay');
      dom.flowVideo.poster = 'img/hero/poster-ccbb.jpg';
      dom.flowVideo.pause();
      if (dom.loopVideo) dom.loopVideo.pause();
      concluirAnimacao();
      return;
    }

    const fallbackTitulo = setTimeout(mostrarTitulo, 2400);
    const fallbackFim = setTimeout(iniciarLoopRotunda, 8500);

    dom.flowVideo.addEventListener('timeupdate', () => {
      if (!tituloVisivel && dom.flowVideo.currentTime >= 1.8) {
        clearTimeout(fallbackTitulo);
        mostrarTitulo();
      }
      if (!loopAtivo && dom.flowVideo.duration && dom.flowVideo.currentTime >= dom.flowVideo.duration - 0.12) {
        clearTimeout(fallbackFim);
        iniciarLoopRotunda();
      }
    });

    dom.flowVideo.addEventListener('ended', () => {
      clearTimeout(fallbackTitulo);
      clearTimeout(fallbackFim);
      iniciarLoopRotunda();
    });

    dom.flowVideo.addEventListener('error', () => {
      clearTimeout(fallbackTitulo);
      clearTimeout(fallbackFim);
      iniciarLoopRotunda();
    });

    dom.flowVideo.play().catch(() => {
      clearTimeout(fallbackTitulo);
      clearTimeout(fallbackFim);
      iniciarLoopRotunda();
    });
  }

  function configurarVisibilidadeHero() {
    if (reduzMovimento || !('IntersectionObserver' in window) || !dom.journey) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        heroVisivel = entry.isIntersecting;
        if (!loopAtivo || !dom.loopVideo) return;
        if (heroVisivel) {
          dom.loopVideo.play().catch(() => {});
        } else {
          dom.loopVideo.pause();
        }
      });
    }, { threshold: 0.05 });

    observer.observe(dom.journey);
  }

  function atualizarPorScroll() {
    if (!dom.header || !dom.journey) return;
    const alturaHero = dom.journey.offsetHeight || window.innerHeight;
    const headerH = dom.header.getBoundingClientRect().height || 76;
    const y = window.scrollY;
    if (!autoScrollExecutado && y > 40) {
      usuarioRolouManual = true;
    }
    const limite = Math.max(80, Math.floor(alturaHero - headerH - 4));
    dom.header.classList.toggle('is-scrolled', y > 24 && y <= limite);
    dom.header.classList.toggle('is-solid', y > limite);

    document.querySelectorAll('.ccbb-nav__link[href^="#"]').forEach((link) => {
      const alvo = document.querySelector(link.getAttribute('href'));
      if (!alvo) return;
      const rect = alvo.getBoundingClientRect();
      const pontoRef = headerH + 24;
      const ativo = rect.top <= pontoRef && rect.bottom > pontoRef;
      link.classList.toggle('is-active', ativo);
      if (ativo) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (!reduzMovimento && dom.layer && y <= alturaHero) {
      const deslocamento = (y * 0.16).toFixed(1);
      dom.layer.style.setProperty('--scroll-y', `${deslocamento}px`);
    }
  }

  function animarInerciaMouse() {
    rafParallax = null;
    if (!dom.layer) return;

    atualX += (alvoX - atualX) * 0.065;
    atualY += (alvoY - atualY) * 0.065;

    dom.layer.style.setProperty('--px', `${atualX.toFixed(2)}px`);
    dom.layer.style.setProperty('--py', `${atualY.toFixed(2)}px`);

    if (Math.abs(alvoX - atualX) > 0.05 || Math.abs(alvoY - atualY) > 0.05) {
      rafParallax = requestAnimationFrame(animarInerciaMouse);
    }
  }

  function configurarMouseParallax() {
    if (!ponteiroFino || reduzMovimento || !dom.journey || !dom.layer) return;
    dom.journey.addEventListener('mousemove', (e) => {
      alvoX = (e.clientX / window.innerWidth - 0.5) * -16;
      alvoY = (e.clientY / window.innerHeight - 0.5) * -11;
      if (!rafParallax) {
        rafParallax = requestAnimationFrame(animarInerciaMouse);
      }
    }, { passive: true });

    dom.journey.addEventListener('mouseleave', () => {
      alvoX = 0;
      alvoY = 0;
      if (!rafParallax) {
        rafParallax = requestAnimationFrame(animarInerciaMouse);
      }
    }, { passive: true });
  }

  function configurarMenuMobile() {
    if (!dom.menuBtn || !dom.mobileSheet) return;

    function definirMenuAberto(abrir) {
      dom.menuBtn.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      dom.menuBtn.setAttribute('aria-label', abrir ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
      dom.mobileSheet.hidden = !abrir;
      document.body.style.overflow = abrir ? 'hidden' : '';
      dom.menuBtn.innerHTML = abrir
        ? '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>'
        : '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>';
    }

    dom.menuBtn.addEventListener('click', () => {
      const aberto = dom.menuBtn.getAttribute('aria-expanded') === 'true';
      definirMenuAberto(!aberto);
    });

    dom.mobileSheet.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => definirMenuAberto(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !dom.mobileSheet.hidden) {
        definirMenuAberto(false);
        dom.menuBtn.focus();
      }
    });
  }

  function configurarAncorasSecoes() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const alvo = document.querySelector(hash);
      if (!alvo) return;

      e.preventDefault();
      usuarioRolouManual = true;
      cancelarRolagemSuave();

      const destinoY = obterDestinoSecao(alvo);
      if (reduzMovimento) {
        window.scrollTo(0, destinoY);
      } else {
        rolarSuavementeLento(destinoY, 680);
      }

      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', hash);
      }
    });
  }

  function init() {
    atualizarHorarioOficial();
    configurarMenuMobile();
    configurarAncorasSecoes();
    configurarMouseParallax();
    configurarVisibilidadeHero();
    configurarAnimacaoCompleta();
    atualizarPorScroll();

    window.addEventListener('scroll', atualizarPorScroll, { passive: true });
    window.addEventListener('wheel', cancelarRolagemSuave, { passive: true });
    window.addEventListener('touchmove', cancelarRolagemSuave, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.CCBBHero = {
    mostrarTitulo,
    concluirAnimacao,
    iniciarLoopRotunda
  };
})();
