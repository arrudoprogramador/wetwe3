(function () {
  'use strict';

  if (typeof dados === 'undefined') {
    console.error('Objeto "dados" não encontrado. Verifique a importação de dados.js.');
    return;
  }
  const LIMITE_BILHETES_VISITANTE = 4;

  const estado = {
    etapa: 1,
    filtroTipo: 'todos',
    termoBusca: '',
    atracaoSelecionada: null,
    dataSelecionada: null,
    horarioSelecionado: null,
    cotaSelecionada: 'padrao',
    bandejaBilhetes: [],
    proximoIdBilhete: 1,
    titular: {
      nome: '',
      email: '',
      doc: '',
      acessibilidade: []
    },
    ultimoVoucher: null
  };
  const dom = {
    stepper: document.querySelector('.ing-stepper'),
    stepItems: document.querySelectorAll('.ing-step-item'),
    panels: document.querySelectorAll('.ing-panel-step'),
    filterTabs: document.getElementById('ing-filter-tabs'),
    inputBuscaAtracao: document.getElementById('ing-search-atracao'),
    attractionsList: document.getElementById('ing-attractions-list'),
    datesGrid: document.getElementById('ing-dates-grid'),
    timesGrid: document.getElementById('ing-times-grid'),
    cotasRadiosWrap: document.getElementById('ing-cotas-radios'),
    cotaRadios: document.querySelectorAll('input[name="cota-tipo"]'),
    cotaDescricao: document.getElementById('cota-descricao-texto'),
    bandejaLista: document.getElementById('ing-tray-list'),
    bandejaContador: document.getElementById('ing-tray-count'),
    btnAdicionarInteira: document.getElementById('btn-add-inteira'),
    btnAdicionarMeia: document.getElementById('btn-add-meia'),
    btnAdicionarGratis: document.getElementById('btn-add-gratis'),
    summaryAtracao: document.getElementById('summary-atracao'),
    summaryLocal: document.getElementById('summary-local'),
    summaryData: document.getElementById('summary-data'),
    summaryHorario: document.getElementById('summary-horario'),
    summaryCota: document.getElementById('summary-cota'),
    summaryQtd: document.getElementById('summary-qtd'),
    summaryTotal: document.getElementById('summary-total'),
    groupNome: document.getElementById('group-nome'),
    labelNome: document.getElementById('label-ing-nome'),
    labelDoc: document.getElementById('label-ing-doc'),
    helpDoc: document.getElementById('help-ing-doc'),
    step4Desc: document.getElementById('step-4-desc'),
    inputNome: document.getElementById('ing-nome'),
    inputEmail: document.getElementById('ing-email'),
    inputDoc: document.getElementById('ing-doc'),
    groupCpf: document.getElementById('group-cpf'),
    chkAcessibilidade: document.querySelectorAll('input[name="acessibilidade"]'),
    stepAlert: document.getElementById('ing-step-alert'),
    btnPrev: document.getElementById('ing-btn-prev'),
    btnNext: document.getElementById('ing-btn-next'),
    voucherStatusTag: document.getElementById('voucher-status-tag'),
    voucherLocator: document.getElementById('voucher-locator'),
    voucherCountSummary: document.getElementById('voucher-count-summary'),
    voucherPrintMeta: document.getElementById('voucher-print-meta'),
    voucherTicketsDeck: document.getElementById('voucher-tickets-deck'),
    btnPrintVoucher: document.getElementById('ing-btn-print'),
    btnResetFlow: document.getElementById('ing-btn-reset')
  };

  function escaparHtml(valor) {
    return String(valor == null ? '' : valor)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function exibirAlertaFluxo(msg, tipo) {
    if (!dom.stepAlert) return;
    if (!msg) {
      dom.stepAlert.hidden = true;
      dom.stepAlert.textContent = '';
      dom.stepAlert.classList.remove('ing-step-alert--info');
      return;
    }
    dom.stepAlert.textContent = msg;
    dom.stepAlert.classList.toggle('ing-step-alert--info', tipo === 'info');
    dom.stepAlert.hidden = false;
  }

  function formatarMascaraCpf(valor) {
    const digitos = String(valor || '').replace(/\D/g, '').slice(0, 11);
    if (digitos.length <= 3) return digitos;
    if (digitos.length <= 6) return digitos.slice(0, 3) + '.' + digitos.slice(3);
    if (digitos.length <= 9) return digitos.slice(0, 3) + '.' + digitos.slice(3, 6) + '.' + digitos.slice(6);
    return digitos.slice(0, 3) + '.' + digitos.slice(3, 6) + '.' + digitos.slice(6, 9) + '-' + digitos.slice(9, 11);
  }

  function obterCotasVisitante() {
    const todas = Array.isArray(dados.cotas) ? dados.cotas : [];
    const publicas = todas.filter(function (c) { return !c.exclusivaRecepcao && c.id !== 'fila'; });
    return publicas.length > 0 ? publicas : [
      { id: 'padrao', nome: 'Cota Geral (Padrão)', descricao: 'Acesso geral com documento / CPF do titular', exigeCpf: true, limiteVisitante: 4 },
      { id: 'menor', nome: 'Cota Menor', descricao: 'Menores de 12 anos acompanhados por responsável legal; não coleta nome e exige CPF do responsável', exigeCpf: true, limiteVisitante: 4 },
      { id: 'estrangeiro', nome: 'Cota Estrangeiro', descricao: 'Visitantes internacionais sem exigência de CPF', exigeCpf: false, limiteVisitante: 4 }
    ];
  }

  function obterObjetoCota(cotaId) {
    const lista = obterCotasVisitante();
    return lista.find(function (c) { return c.id === cotaId; }) || lista[0];
  }

  function obterParametroAtracao() {
    try {
      return new URLSearchParams(window.location.search).get('atracao');
    } catch (e) {
      return null;
    }
  }

  function obterAtracaoDaUrl() {
    const id = obterParametroAtracao();
    if (!id) return null;
    const atracoes = Array.isArray(dados.atracoes) ? dados.atracoes : [];
    return atracoes.find(function (a) { return a && a.id === id; }) || null;
  }

  function obterNomeLocal(localId) {
    if (!dados.locais) return 'Prédio Histórico';
    const l = dados.locais.find(function (item) { return item.id === localId; });
    return l ? l.nome : 'Prédio Histórico';
  }

  function formatarMoeda(val) {
    return 'R$ ' + val.toFixed(2).replace('.', ',');
  }

  function formatarDataBR(isoStr) {
    if (!isoStr) return '--/--/----';
    const p = isoStr.split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : isoStr;
  }

  function gerarLocalizador() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let cod = 'CCBB-';
    for (let i = 0; i < 6; i++) {
      cod += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return cod;
  }
  function gerarQRCodeSVG(texto) {
    const tamanho = 25;
    const matriz = Array.from({ length: tamanho }, function () { return Array(tamanho).fill(false); });

    function desenharFinder(startX, startY) {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
            matriz[startY + r][startX + c] = true;
          }
        }
      }
    }
    desenharFinder(0, 0);
    desenharFinder(tamanho - 7, 0);
    desenharFinder(0, tamanho - 7);

    let hash = 0;
    for (let i = 0; i < texto.length; i++) {
      hash = ((hash << 5) - hash) + texto.charCodeAt(i);
      hash |= 0;
    }

    for (let r = 0; r < tamanho; r++) {
      for (let c = 0; c < tamanho; c++) {
        const noF1 = r < 8 && c < 8;
        const noF2 = r < 8 && c >= tamanho - 8;
        const noF3 = r >= tamanho - 8 && c < 8;
        if (!noF1 && !noF2 && !noF3) {
          const bit = Math.abs((hash ^ (r * 31 + c * 17))) % 3;
          if (bit === 0 || (r % 2 === 0 && c % 3 === 0)) {
            matriz[r][c] = true;
          }
        }
      }
    }

    const cellSize = 3.6;
    let rects = '';
    for (let r = 0; r < tamanho; r++) {
      for (let c = 0; c < tamanho; c++) {
        if (matriz[r][c]) {
          rects += '<rect x="' + (c * cellSize) + '" y="' + (r * cellSize) + '" width="' + cellSize + '" height="' + cellSize + '" fill="#181512" />';
        }
      }
    }
    const dim = tamanho * cellSize;
    return '<svg viewBox="0 0 ' + dim + ' ' + dim + '" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Code">' +
           '<rect width="' + dim + '" height="' + dim + '" fill="#ffffff" />' +
           rects +
           '</svg>';
  }
  function adicionarBilheteBandeja(tipo, nomeTipo, preco) {
    const cotaObj = obterObjetoCota(estado.cotaSelecionada);
    const limite = (cotaObj && cotaObj.limiteVisitante) ? cotaObj.limiteVisitante : LIMITE_BILHETES_VISITANTE;

    if (estado.bandejaBilhetes.length >= limite) {
      exibirAlertaFluxo('Limite do visitante atingido: até ' + limite + ' bilhetes por reserva. Para grupos maiores, procure a Recepção.');
      return;
    }

    exibirAlertaFluxo('');
    const novoBilhete = {
      idTemp: estado.proximoIdBilhete++,
      tipo: tipo,
      nomeTipo: nomeTipo,
      preco: preco,
      cota: estado.cotaSelecionada
    };

    estado.bandejaBilhetes.push(novoBilhete);
    renderizarBandejaBilhetes();
    atualizarCamposIdentificacao();
    atualizarResumo();
  }

  function removerBilheteEspecifico(idTemp) {
    estado.bandejaBilhetes = estado.bandejaBilhetes.filter(function (b) {
      return b.idTemp !== idTemp;
    });
    exibirAlertaFluxo('');
    renderizarBandejaBilhetes();
    atualizarCamposIdentificacao();
    atualizarResumo();
  }

  function renderizarBandejaBilhetes() {
    if (!dom.bandejaLista) return;
    dom.bandejaLista.innerHTML = '';

    if (dom.bandejaContador) {
      dom.bandejaContador.textContent = estado.bandejaBilhetes.length;
    }

    const noLimite = estado.bandejaBilhetes.length >= LIMITE_BILHETES_VISITANTE;
    [dom.btnAdicionarGratis, dom.btnAdicionarInteira, dom.btnAdicionarMeia].forEach(function (btn) {
      if (btn) btn.disabled = noLimite;
    });

    if (estado.bandejaBilhetes.length === 0) {
      dom.bandejaLista.innerHTML = '<li class="ing-tray-empty">Nenhum bilhete adicionado ainda. Clique nos botões acima para incluir até 4 bilhetes.</li>';
      return;
    }

    estado.bandejaBilhetes.forEach(function (b, index) {
      const li = document.createElement('li');
      li.className = 'ing-tray-item';

      const precoTexto = b.preco === 0 ? 'Gratuito' : formatarMoeda(b.preco);
      const cotasDisp = obterCotasVisitante();
      const opcoesCotaHtml = cotasDisp.map(function (c) {
        const sel = c.id === b.cota ? ' selected' : '';
        return '<option value="' + escaparHtml(c.id) + '"' + sel + '>' + escaparHtml(c.nome.replace(' (Padrão)', '')) + '</option>';
      }).join('');

      li.innerHTML =
        '<div class="ing-tray-item__info">' +
          '<strong>Bilhete #' + (index + 1) + ' — ' + escaparHtml(b.nomeTipo) + ' (' + precoTexto + ')</strong>' +
          '<div class="ing-tray-item__cota-row">' +
            '<label class="ing-tray-cota-label" for="tray-cota-' + b.idTemp + '">Cota deste bilhete:</label>' +
            '<select id="tray-cota-' + b.idTemp + '" class="ing-tray-cota-select" aria-label="Cota do bilhete ' + (index + 1) + '">' +
              opcoesCotaHtml +
            '</select>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="ing-btn-remove-single" title="Remover este bilhete" aria-label="Remover bilhete ' + (index + 1) + '">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
          '<span>Remover</span>' +
        '</button>';

      const selectCotaItem = li.querySelector('.ing-tray-cota-select');
      if (selectCotaItem) {
        selectCotaItem.addEventListener('change', function () {
          b.cota = selectCotaItem.value;
          atualizarCamposIdentificacao();
          atualizarResumo();
        });
      }

      li.querySelector('.ing-btn-remove-single').addEventListener('click', function () {
        removerBilheteEspecifico(b.idTemp);
      });

      dom.bandejaLista.appendChild(li);
    });
  }

  function renderizarOpcoesCotaVisitante() {
    if (!dom.cotasRadiosWrap) return;
    const cotas = obterCotasVisitante();
    dom.cotasRadiosWrap.innerHTML = '';

    cotas.forEach(function (cota) {
      const label = document.createElement('label');
      label.className = 'ing-cota-option';

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'cota-tipo';
      input.value = cota.id;
      if (cota.id === estado.cotaSelecionada) input.checked = true;

      input.addEventListener('change', function () {
        if (input.checked) atualizarExibicaoCota(cota.id);
      });

      const span = document.createElement('span');
      span.textContent = cota.nome.replace(' (Padrão)', '');

      label.appendChild(input);
      label.appendChild(span);
      dom.cotasRadiosWrap.appendChild(label);
    });
  }

  function obterRequisitosIdentificacao() {
    const cotasLista = estado.bandejaBilhetes.length > 0
      ? estado.bandejaBilhetes.map(function (b) { return b.cota || 'padrao'; })
      : [estado.cotaSelecionada || 'padrao'];

    const unicas = [];
    cotasLista.forEach(function (c) {
      if (unicas.indexOf(c) === -1) unicas.push(c);
    });

    const exigeNome = unicas.some(function (c) { return c !== 'menor'; });
    const exigeCpf = unicas.some(function (c) {
      const obj = obterObjetoCota(c);
      return Boolean(obj && obj.exigeCpf);
    });

    return {
      cotasUnicas: unicas,
      exigeNome: exigeNome,
      exigeCpf: exigeCpf,
      temGeral: unicas.indexOf('padrao') !== -1,
      temMenor: unicas.indexOf('menor') !== -1,
      temEstrangeiro: unicas.indexOf('estrangeiro') !== -1
    };
  }

  function atualizarCamposIdentificacao() {
    const req = obterRequisitosIdentificacao();

    if (dom.groupNome) dom.groupNome.hidden = !req.exigeNome;
    if (dom.inputNome) {
      dom.inputNome.required = req.exigeNome;
      if (!req.exigeNome) dom.inputNome.value = '';
    }

    if (dom.groupCpf) dom.groupCpf.style.display = req.exigeCpf ? 'flex' : 'none';
    if (dom.inputDoc) dom.inputDoc.required = req.exigeCpf;

    if (dom.labelNome) {
      if (req.temEstrangeiro && !req.temGeral) {
        dom.labelNome.textContent = 'Nome Completo do Visitante *';
      } else {
        dom.labelNome.textContent = 'Nome Completo do Titular *';
      }
    }

    if (dom.labelDoc) {
      if (req.temGeral && req.temMenor) {
        dom.labelDoc.textContent = 'CPF do Titular / Responsável Legal (11 dígitos) *';
      } else if (req.temMenor) {
        dom.labelDoc.textContent = 'CPF do Responsável Legal (11 dígitos) *';
      } else {
        dom.labelDoc.textContent = 'CPF do Titular (11 dígitos) *';
      }
    }

    if (dom.helpDoc) {
      if (req.temGeral && req.temMenor) {
        dom.helpDoc.textContent = 'Obrigatório para os bilhetes de Cota Geral e Cota Menor selecionados.';
      } else if (req.temMenor) {
        dom.helpDoc.textContent = 'Na Cota Menor, informe apenas o CPF do adulto responsável.';
      } else {
        dom.helpDoc.textContent = 'Obrigatório para a Cota Geral.';
      }
    }
  }

  function atualizarExibicaoCota(cotaId) {
    const cotaObj = obterObjetoCota(cotaId);
    estado.cotaSelecionada = cotaObj.id;

    if (dom.cotaDescricao) {
      dom.cotaDescricao.textContent = cotaObj.nome + ': ' + cotaObj.descricao + '.';
    }

    atualizarCamposIdentificacao();
    atualizarResumo();
  }
  function renderizarListaAtracoes() {
    if (!dom.attractionsList) return;
    dom.attractionsList.innerHTML = '';

    const atracoes = dados.atracoes || [];
    const termo = estado.termoBusca.toLowerCase().trim();

    const filtradas = atracoes.filter(function (item) {
      const matchTipo = estado.filtroTipo === 'todos' || item.tipo === estado.filtroTipo;
      const matchBusca = !termo || item.titulo.toLowerCase().includes(termo) || (item.descricao && item.descricao.toLowerCase().includes(termo));
      return matchTipo && matchBusca;
    });

    if (filtradas.length === 0) {
      dom.attractionsList.innerHTML = '<p class="ing-empty-state">Nenhuma atividade encontrada com os filtros atuais.</p>';
      return;
    }

    filtradas.forEach(function (item) {
      const card = document.createElement('article');
      card.className = 'ing-attraction-card';
      if (estado.atracaoSelecionada && estado.atracaoSelecionada.id === item.id) {
        card.classList.add('is-selected');
      }

      const ehGratis = !item.ingressos || (!item.ingressos.includes('inteira') && !item.ingressos.includes('meia'));
      const localNome = obterNomeLocal(item.localId);

      card.innerHTML = 
        '<div class="ing-card-top">' +
          '<div class="ing-card-badges">' +
            '<span class="ing-badge ing-badge--tipo">' + item.tipo + '</span>' +
            '<span class="ing-badge ing-badge--classificacao">' + (item.classificacao || 'Livre') + '</span>' +
          '</div>' +
          '<span class="ing-badge ' + (ehGratis ? 'ing-badge--gratis' : 'ing-badge--pago') + '">' + (ehGratis ? 'Entrada Gratuita' : 'R$ 30 / R$ 15') + '</span>' +
        '</div>' +
        '<h3 class="ing-card-title">' + item.titulo + '</h3>' +
        '<div class="ing-card-meta">' +
          '<span>Local: ' + localNome + '</span>' +
          (item.inicio ? '<span>Período: até ' + formatarDataBR(item.fim || item.inicio) + '</span>' : '<span>Programação regular</span>') +
        '</div>' +
        (item.descricao ? '<p class="ing-card-desc">' + item.descricao + '</p>' : '');

      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-pressed',
        estado.atracaoSelecionada && estado.atracaoSelecionada.id === item.id ? 'true' : 'false');

      function selecionar() {
        const mudouAtracao = !estado.atracaoSelecionada || estado.atracaoSelecionada.id !== item.id;
        estado.atracaoSelecionada = item;
        if (mudouAtracao && estado.bandejaBilhetes.length > 0) {
          estado.bandejaBilhetes = [];
          renderizarBandejaBilhetes();
          atualizarCamposIdentificacao();
        }
        renderizarListaAtracoes();
        atualizarBotoesDisponiveisPorAtividade(item);
        atualizarResumo();
      }

      card.addEventListener('click', selecionar);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selecionar();
        }
      });

      dom.attractionsList.appendChild(card);
    });
  }

  function atualizarBotoesDisponiveisPorAtividade(item) {
    const ehGratis = !item.ingressos || (!item.ingressos.includes('inteira') && !item.ingressos.includes('meia'));
    if (dom.btnAdicionarInteira && dom.btnAdicionarMeia && dom.btnAdicionarGratis) {
      if (ehGratis) {
        dom.btnAdicionarGratis.style.display = 'inline-flex';
        dom.btnAdicionarInteira.style.display = 'none';
        dom.btnAdicionarMeia.style.display = 'none';
      } else {
        dom.btnAdicionarGratis.style.display = 'none';
        dom.btnAdicionarInteira.style.display = 'inline-flex';
        dom.btnAdicionarMeia.style.display = 'inline-flex';
      }
    }
  }
  function dataParaISO(data) {
    return data.getFullYear() + '-' +
      String(data.getMonth() + 1).padStart(2, '0') + '-' +
      String(data.getDate()).padStart(2, '0');
  }

  function adicionarHorarioDisponivel(disponibilidade, data, horario, inicio, fim, hoje, limite) {
    if (
      typeof data !== 'string' ||
      typeof horario !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(data) ||
      !/^\d{2}:\d{2}$/.test(horario) ||
      data < hoje ||
      data > limite ||
      (inicio && data < inicio) ||
      (fim && data > fim)
    ) return;

    if (!disponibilidade.has(data)) disponibilidade.set(data, new Set());
    disponibilidade.get(data).add(horario);
  }

  function obterDisponibilidadeAtracao(atracao) {
    const hojeDate = new Date();
    hojeDate.setHours(0, 0, 0, 0);
    const limiteDate = new Date(hojeDate);
    limiteDate.setDate(limiteDate.getDate() + 13);
    const hoje = dataParaISO(hojeDate);
    const limite = dataParaISO(limiteDate);
    const inicio = atracao.inicio || hoje;
    const fim = atracao.fim || limite;
    const disponibilidade = new Map();

    (Array.isArray(dados.sessoes) ? dados.sessoes : [])
      .filter(function (sessao) { return sessao.atracaoId === atracao.id; })
      .forEach(function (sessao) {
        adicionarHorarioDisponivel(disponibilidade, sessao.data, sessao.hora, inicio, fim, hoje, limite);
      });

    (Array.isArray(dados.atividades) ? dados.atividades : [])
      .filter(function (atividade) { return atividade.atracaoId === atracao.id; })
      .forEach(function (atividade) {
        const horarios = Array.isArray(atividade.faixas)
          ? atividade.faixas.map(function (faixa) { return faixa.inicioHora; })
          : [atividade.inicioHora];

        if (Array.isArray(atividade.datas)) {
          atividade.datas.forEach(function (data) {
            horarios.forEach(function (horario) {
              adicionarHorarioDisponivel(disponibilidade, data, horario, inicio, fim, hoje, limite);
            });
          });
        }

        if (Array.isArray(atividade.diasSemana)) {
          const inicioAtividade = atividade.aPartirDe
            ? new Date(atividade.aPartirDe + 'T00:00:00')
            : hojeDate;
          const primeiroDia = new Date(Math.max(hojeDate.getTime(), inicioAtividade.getTime()));
          primeiroDia.setHours(0, 0, 0, 0);

          for (let data = primeiroDia; dataParaISO(data) <= limite; data.setDate(data.getDate() + 1)) {
            const iso = dataParaISO(data);
            if (iso < inicio || iso > fim || atividade.diasSemana.indexOf(data.getDay()) === -1) continue;
            horarios.forEach(function (horario) {
              adicionarHorarioDisponivel(disponibilidade, iso, horario, inicio, fim, hoje, limite);
            });
          }
        }
      });

    if (Array.isArray(atracao.regraHorario)) {
      for (let data = new Date(hojeDate); dataParaISO(data) <= limite; data.setDate(data.getDate() + 1)) {
        const iso = dataParaISO(data);
        if (iso < inicio || iso > fim) continue;
        atracao.regraHorario.forEach(function (regra) {
          if (regra.diaSemana === data.getDay()) {
            adicionarHorarioDisponivel(disponibilidade, iso, regra.hora, inicio, fim, hoje, limite);
          }
        });
      }
    }

    if (disponibilidade.size === 0 && atracao.funcionamento !== 'sessoes') {
      const unidades = Array.isArray(dados.unidades) ? dados.unidades : [];
      const unidade = unidades.find(function (u) { return u.id === (atracao.unidadeId || 'sp'); }) || { diasFechados: [2] };
      const diasFechados = Array.isArray(unidade.diasFechados) ? unidade.diasFechados : [2];
      const faixasPadrao = ['09:30', '11:00', '13:30', '15:00', '16:30', '18:00', '19:00'];

      for (let data = new Date(hojeDate); dataParaISO(data) <= limite; data.setDate(data.getDate() + 1)) {
        const iso = dataParaISO(data);
        if (iso < inicio || iso > fim) continue;
        if (diasFechados.indexOf(data.getDay()) !== -1) continue;
        faixasPadrao.forEach(function (hora) {
          adicionarHorarioDisponivel(disponibilidade, iso, hora, inicio, fim, hoje, limite);
        });
      }
    }

    if (
      disponibilidade.size === 0 &&
      (atracao.funcionamento === 'unidade' || !atracao.funcionamento)
    ) {
      const unidades = Array.isArray(dados.unidades) ? dados.unidades : [];
      const unidade = unidades.find(function (u) { return u.id === (atracao.unidadeId || 'sp'); }) || { diasFechados: [2] };
      const diasFechados = Array.isArray(unidade.diasFechados) ? unidade.diasFechados : [2];
      const faixasPadrao = ['09:30', '11:00', '13:30', '15:00', '16:30', '18:00', '19:00'];

      for (let data = new Date(hojeDate); dataParaISO(data) <= limite; data.setDate(data.getDate() + 1)) {
        const iso = dataParaISO(data);
        if (iso < inicio || iso > fim) continue;
        if (diasFechados.indexOf(data.getDay()) !== -1) continue;
        faixasPadrao.forEach(function (hora) {
          adicionarHorarioDisponivel(disponibilidade, iso, hora, inicio, fim, hoje, limite);
        });
      }
    }

    const ordenada = new Map();
    Array.from(disponibilidade.keys()).sort().forEach(function (data) {
      ordenada.set(data, Array.from(disponibilidade.get(data)).sort());
    });
    return ordenada;
  }

  let assinaturaDisponibilidadeAtual = '';

  function renderizarDatasEHorarios() {
    if (!dom.datesGrid || !dom.timesGrid) return;
    dom.datesGrid.innerHTML = '';
    dom.timesGrid.innerHTML = '';

    const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const disponibilidade = estado.atracaoSelecionada
      ? obterDisponibilidadeAtracao(estado.atracaoSelecionada)
      : new Map();
    assinaturaDisponibilidadeAtual = JSON.stringify(Array.from(disponibilidade.entries()));
    const datas = Array.from(disponibilidade.keys());

    if (!disponibilidade.has(estado.dataSelecionada)) {
      estado.dataSelecionada = null;
      estado.horarioSelecionado = null;
    } else if (disponibilidade.get(estado.dataSelecionada).indexOf(estado.horarioSelecionado) === -1) {
      estado.horarioSelecionado = null;
    }

    if (datas.length === 0) {
      dom.datesGrid.innerHTML = '<p class="ing-empty-state">Não há datas e horários divulgados para esta atividade.</p>';
    }

    datas.forEach(function (iso) {
      const partes = iso.split('-').map(Number);
      const data = new Date(partes[0], partes[1] - 1, partes[2]);
      const diaSemana = data.getDay();
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ing-date-btn';
      btn.setAttribute('aria-pressed', String(estado.dataSelecionada === iso));
      if (estado.dataSelecionada === iso) btn.classList.add('is-selected');
      btn.innerHTML =
        '<span class="ing-date-weekday">' + diasSemana[diaSemana] + '</span>' +
        '<span class="ing-date-day">' + data.getDate() + '</span>' +
        '<span class="ing-date-month">' + meses[data.getMonth()] + '</span>';
      btn.addEventListener('click', function () {
        estado.dataSelecionada = iso;
        renderizarDatasEHorarios();
        atualizarResumo();
      });
      dom.datesGrid.appendChild(btn);
    });

    const horarios = estado.dataSelecionada
      ? disponibilidade.get(estado.dataSelecionada) || []
      : [];
    if (!estado.dataSelecionada && datas.length > 0) {
      dom.timesGrid.innerHTML = '<p class="ing-empty-state">Selecione uma data para consultar os horários.</p>';
    }

    horarios.forEach(function (horario) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ing-time-btn';
      btn.setAttribute('aria-pressed', String(estado.horarioSelecionado === horario));
      if (estado.horarioSelecionado === horario) btn.classList.add('is-selected');
      btn.textContent = horario;
      btn.addEventListener('click', function () {
        estado.horarioSelecionado = horario;
        exibirAlertaFluxo('');
        renderizarDatasEHorarios();
        atualizarResumo();
      });
      dom.timesGrid.appendChild(btn);
    });
  }

  function verificarAtualizacaoDisponibilidade() {
    if (estado.etapa !== 2 || !estado.atracaoSelecionada) return;
    const disponibilidade = obterDisponibilidadeAtracao(estado.atracaoSelecionada);
    const assinatura = JSON.stringify(Array.from(disponibilidade.entries()));
    if (assinatura !== assinaturaDisponibilidadeAtual) renderizarDatasEHorarios();
  }
  function atualizarResumo() {
    if (dom.summaryAtracao) {
      dom.summaryAtracao.textContent = estado.atracaoSelecionada ? estado.atracaoSelecionada.titulo : 'Nenhuma selecionada';
    }
    if (dom.summaryLocal) {
      dom.summaryLocal.textContent = estado.atracaoSelecionada ? obterNomeLocal(estado.atracaoSelecionada.localId) : 'CCBB São Paulo';
    }
    if (dom.summaryData) {
      dom.summaryData.textContent = estado.dataSelecionada ? formatarDataBR(estado.dataSelecionada) : 'A definir';
    }
    if (dom.summaryHorario) {
      dom.summaryHorario.textContent = estado.horarioSelecionado ? estado.horarioSelecionado + 'h' : 'A definir';
    }
    if (dom.summaryCota) {
      if (estado.bandejaBilhetes.length > 0) {
        const nomesUnicos = [];
        estado.bandejaBilhetes.forEach(function (b) {
          const obj = obterObjetoCota(b.cota);
          const nomeLimpo = obj ? obj.nome.replace(' (Padrão)', '') : 'Cota Geral';
          if (nomesUnicos.indexOf(nomeLimpo) === -1) nomesUnicos.push(nomeLimpo);
        });
        dom.summaryCota.textContent = nomesUnicos.join(', ');
      } else {
        const cotaObj = obterObjetoCota(estado.cotaSelecionada);
        dom.summaryCota.textContent = cotaObj ? cotaObj.nome.replace(' (Padrão)', '') : 'Cota Geral';
      }
    }

    const qtd = estado.bandejaBilhetes.length;
    if (dom.summaryQtd) {
      dom.summaryQtd.textContent = qtd + ' / ' + LIMITE_BILHETES_VISITANTE + (qtd === 1 ? ' bilhete' : ' bilhetes');
    }

    let total = 0;
    estado.bandejaBilhetes.forEach(function (b) { total += b.preco; });

    if (dom.summaryTotal) {
      dom.summaryTotal.textContent = total === 0 ? 'Gratuito' : formatarMoeda(total);
    }
  }

  function sincronizarTitular() {
    estado.titular.nome = dom.inputNome ? dom.inputNome.value.trim() : '';
    estado.titular.email = dom.inputEmail ? dom.inputEmail.value.trim() : '';
    estado.titular.doc = dom.inputDoc ? dom.inputDoc.value.trim() : '';
    estado.titular.acessibilidade = Array.prototype.slice.call(dom.chkAcessibilidade)
      .filter(function (c) { return c.checked; })
      .map(function (c) { return c.value; });
  }

  function validarIdentificacaoVisitante() {
    sincronizarTitular();
    const req = obterRequisitosIdentificacao();
    const nome = dom.inputNome ? dom.inputNome.value.trim() : '';
    const email = dom.inputEmail ? dom.inputEmail.value.trim() : '';
    if (req.exigeNome && nome.length < 3) {
      exibirAlertaFluxo('Informe o nome completo do titular (mínimo 3 caracteres).');
      if (dom.inputNome) dom.inputNome.focus();
      return false;
    }
    if (!email || email.indexOf('@') === -1) {
      exibirAlertaFluxo('Informe um e-mail válido para confirmação da reserva.');
      if (dom.inputEmail) dom.inputEmail.focus();
      return false;
    }

    if (req.exigeCpf) {
      const cpfDigitos = dom.inputDoc ? dom.inputDoc.value.replace(/\D/g, '') : '';
      if (cpfDigitos.length !== 11) {
        const rotulo = (req.temMenor && !req.temGeral)
          ? 'CPF do responsável legal'
          : 'CPF válido com 11 dígitos';
        exibirAlertaFluxo('Informe o ' + rotulo + ' para prosseguir com as cotas selecionadas.');
        if (dom.inputDoc) dom.inputDoc.focus();
        return false;
      }
    }

    exibirAlertaFluxo('');
    return true;
  }

  function irParaEtapa(etapa) {
    if (etapa < 1 || etapa > 5) return;

    if (etapa > estado.etapa) {
      if (estado.etapa === 1 && !estado.atracaoSelecionada) {
        exibirAlertaFluxo('Selecione uma exposição ou atividade cultural para avançar.');
        return;
      }
      if (estado.etapa === 2 && (!estado.dataSelecionada || !estado.horarioSelecionado)) {
        exibirAlertaFluxo('Escolha o dia e o horário da visita antes de continuar.');
        return;
      }
      if (estado.etapa === 3 && estado.bandejaBilhetes.length === 0) {
        exibirAlertaFluxo('Adicione pelo menos 1 bilhete à bandeja (máximo de 4 bilhetes por reserva).');
        return;
      }
      if (estado.etapa === 4) {
        if (!validarIdentificacaoVisitante()) return;
        if (!concluirEmissaoPedido()) return;
      }
    }

    exibirAlertaFluxo('');
    estado.etapa = etapa;

    dom.stepItems.forEach(function (el, idx) {
      const atual = (idx + 1) === estado.etapa;
      el.classList.toggle('is-active', atual);
      el.classList.toggle('is-done', (idx + 1) < estado.etapa);
      if (atual) {
        el.setAttribute('aria-current', 'step');
      } else {
        el.removeAttribute('aria-current');
      }
    });

    const etapaAtiva = document.querySelector('.ing-step-item.is-active');
    if (dom.stepper && etapaAtiva && window.matchMedia('(max-width: 900px)').matches) {
      etapaAtiva.scrollIntoView({
        block: 'nearest',
        inline: 'center',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    }

    dom.panels.forEach(function (panel, idx) {
      panel.classList.toggle('is-active', (idx + 1) === estado.etapa);
    });

    if (estado.etapa === 2) renderizarDatasEHorarios();
    if (estado.etapa === 3) renderizarBandejaBilhetes();
    if (estado.etapa === 4) atualizarCamposIdentificacao();

    if (dom.btnPrev && dom.btnNext) {
      dom.btnPrev.style.display = (estado.etapa === 1 || estado.etapa === 5) ? 'none' : 'inline-flex';
      if (estado.etapa === 5) {
        dom.btnNext.style.display = 'none';
      } else if (estado.etapa === 4) {
        dom.btnNext.style.display = 'inline-flex';
        dom.btnNext.textContent = 'Confirmar e Emitir (' + estado.bandejaBilhetes.length + ' bilhete' + (estado.bandejaBilhetes.length === 1 ? '' : 's') + ')';
        dom.btnNext.className = 'ing-btn ing-btn--confirm';
      } else {
        dom.btnNext.style.display = 'inline-flex';
        dom.btnNext.textContent = 'Continuar';
        dom.btnNext.className = 'ing-btn ing-btn--next';
      }
    }

    const reduzMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 100, behavior: reduzMovimento ? 'auto' : 'smooth' });
  }
  function gerarBarcodeSVG(texto) {
    let hash = 2166136261;
    for (let i = 0; i < texto.length; i++) {
      hash ^= texto.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    let x = 2;
    let barras = '';
    for (let b = 0; b < 34; b++) {
      const w = ((Math.abs(hash >> (b % 16)) + b * 7) % 3) + 1;
      const gap = ((Math.abs(hash >> ((b + 5) % 16)) + b * 3) % 2) + 1.2;
      barras += '<rect x="' + x.toFixed(1) + '" y="0" width="' + w + '" height="24" fill="#181512" />';
      x += w + gap;
    }
    return '<svg viewBox="0 0 ' + x.toFixed(1) + ' 24" width="100%" height="24" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + barras + '</svg>';
  }

  function renderizarDeckIngressos(novosBilhetes, infoComum) {
    if (!dom.voucherTicketsDeck) return;
    const total = novosBilhetes.length;
    const cotaBadgeClasses = {
      padrao: 'ing-badge--cota-padrao',
      menor: 'ing-badge--cota-menor',
      estrangeiro: 'ing-badge--cota-estrangeiro',
      fila: 'ing-badge--cota-fila'
    };

    const htmlCards = novosBilhetes.map(function (bilhete, idx) {
      const seqStr = String(idx + 1).padStart(2, '0');
      const totalStr = String(total).padStart(2, '0');
      const codigoIndividual = bilhete.localizador;
      const objCota = obterObjetoCota(bilhete.cota);
      const nomeCota = objCota ? objCota.nome.replace(' (Padrão)', '') : 'Cota Geral';
      const badgeClass = cotaBadgeClasses[bilhete.cota] || 'ing-badge--cota-padrao';
      const ehMenor = bilhete.cota === 'menor';
      const precoFmt = bilhete.preco > 0 ? formatarMoeda(bilhete.preco) : 'Gratuito';
      const modalidadeTexto = bilhete.preco > 0
        ? bilhete.tipoIngresso + ' (' + precoFmt + ')'
        : bilhete.tipoIngresso;
      const qrPayload = 'CCBB-SP|' + codigoIndividual + '|' + bilhete.cota + '|' + bilhete.tipoIngresso + '|' + infoComum.data;

      return (
        '<article class="ing-ticket-card ing-ticket-card--single" aria-label="Ingresso ' + (idx + 1) + ' de ' + total + '">' +
          '<div class="ing-ticket-header">' +
            '<div class="ing-ticket-header__brand">' +
              '<img src="img/logo.png" alt="Emblema CCBB" class="ing-pass__emblem">' +
              '<div>' +
                '<strong>CCBB SÃO PAULO</strong>' +
                '<div class="ing-ticket-header__sub">Centro Cultural Banco do Brasil · Ingresso ' + seqStr + ' de ' + totalStr + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="ing-ticket-locator">' + escaparHtml(codigoIndividual) + '</div>' +
          '</div>' +
          '<div class="ing-ticket-body">' +
            '<h3 class="ing-ticket-title">' + escaparHtml(infoComum.atracao) + '</h3>' +
            '<div class="ing-ticket-meta-grid ing-ticket-meta-grid--3col">' +
              '<div class="ing-ticket-meta-item">' +
                '<small>Data da Visita</small>' +
                '<strong>' + escaparHtml(formatarDataBR(infoComum.data)) + '</strong>' +
              '</div>' +
              '<div class="ing-ticket-meta-item">' +
                '<small>Horário</small>' +
                '<strong>' + escaparHtml(infoComum.horario) + 'h</strong>' +
              '</div>' +
              '<div class="ing-ticket-meta-item">' +
                '<small>Espaço</small>' +
                '<strong>' + escaparHtml(infoComum.local) + '</strong>' +
              '</div>' +
              '<div class="ing-ticket-meta-item">' +
                '<small>' + (ehMenor ? 'Identificação' : 'Titular') + '</small>' +
                '<strong>' + escaparHtml(bilhete.titular) + '</strong>' +
              '</div>' +
              '<div class="ing-ticket-meta-item">' +
                '<small>Cota de Acesso</small>' +
                '<div><span class="ing-badge ' + badgeClass + '">' + escaparHtml(nomeCota) + '</span></div>' +
              '</div>' +
              '<div class="ing-ticket-meta-item">' +
                '<small>Modalidade</small>' +
                '<strong>' + escaparHtml(modalidadeTexto) + '</strong>' +
              '</div>' +
            '</div>' +
            '<div class="ing-ticket-qr-section">' +
              '<div class="ing-ticket-qr-code">' + gerarQRCodeSVG(qrPayload) + '</div>' +
              '<div class="ing-ticket-instructions">' +
                '<strong>Ingresso Individual — Via ' + seqStr + '/' + totalStr + '</strong>' +
                '<p>Apresente este ingresso na portaria da <strong>Rua Álvares Penteado, 112</strong> com 15 min de antecedência.</p>' +
                '<div class="ing-pass__barcode" style="margin-top: 8px;">' + gerarBarcodeSVG(codigoIndividual) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    });

    dom.voucherTicketsDeck.innerHTML = htmlCards.join('');
  }

  function concluirEmissaoPedido() {
    sincronizarTitular();
    const locPedido = gerarLocalizador();
    const req = obterRequisitosIdentificacao();
    const apenasMenor = !req.exigeNome;
    const titular = estado.titular;
    const nomeBaseTitular = titular.nome || 'Visitante';
    const titularVoucher = apenasMenor ? 'Cota Menor' : nomeBaseTitular;
    const agora = new Date();
    const horarioEmissao = String(agora.getHours()).padStart(2, '0') + ':' +
      String(agora.getMinutes()).padStart(2, '0');
    const totalBandeja = estado.bandejaBilhetes.length;

    const novosBilhetes = estado.bandejaBilhetes.map(function (bilhete, indice) {
      const cotaBilhete = bilhete.cota || estado.cotaSelecionada || 'padrao';
      const titularBilhete = cotaBilhete === 'menor' ? 'Cota Menor' : nomeBaseTitular;
      const sufixo = totalBandeja > 1 ? ('-' + String(indice + 1).padStart(2, '0')) : '';
      return {
        id: 'BIL-PUB-' + locPedido + '-' + (indice + 1),
        localizador: locPedido + sufixo,
        atracaoId: estado.atracaoSelecionada.id,
        atracaoTitulo: estado.atracaoSelecionada.titulo,
        dataVisita: estado.dataSelecionada,
        horarioVisita: estado.horarioSelecionado,
        cota: cotaBilhete,
        titular: titularBilhete,
        tipoIngresso: bilhete.nomeTipo,
        preco: bilhete.preco,
        horarioEmissao: horarioEmissao
      };
    });

    try {
      const bilhetes = window.CCBBBilhetesStore.carregar();
      window.CCBBBilhetesStore.salvar(novosBilhetes.concat(bilhetes));
    } catch (erro) {
      console.error('Não foi possível registrar os bilhetes emitidos.', erro);
      exibirAlertaFluxo('Não foi possível concluir a emissão. Tente novamente.');
      return false;
    }

    const localNome = obterNomeLocal(estado.atracaoSelecionada.localId);
    const qtdTotal = novosBilhetes.length;

    estado.ultimoVoucher = {
      localizador: locPedido,
      atracao: estado.atracaoSelecionada.titulo,
      data: estado.dataSelecionada,
      horario: estado.horarioSelecionado,
      local: localNome,
      titular: titularVoucher,
      qtd: qtdTotal
    };

    if (dom.voucherLocator) dom.voucherLocator.textContent = locPedido;
    if (dom.voucherStatusTag) {
      dom.voucherStatusTag.textContent = qtdTotal === 1
        ? 'Reserva confirmada · 1 ingresso individual emitido'
        : 'Reserva confirmada · ' + qtdTotal + ' ingressos individuais emitidos';
    }
    if (dom.voucherCountSummary) {
      dom.voucherCountSummary.textContent = qtdTotal === 1
        ? '1 ingresso pronto para impressão ou PDF'
        : qtdTotal + ' ingressos prontos para impressão ou PDF';
    }
    if (dom.voucherPrintMeta) {
      dom.voucherPrintMeta.textContent =
        'Pedido ' + locPedido + ' · ' + qtdTotal + (qtdTotal === 1 ? ' ingresso' : ' ingressos') +
        ' · Rua Álvares Penteado, 112 — Centro Histórico';
    }

    renderizarDeckIngressos(novosBilhetes, {
      atracao: estado.atracaoSelecionada.titulo,
      data: estado.dataSelecionada,
      horario: estado.horarioSelecionado,
      local: localNome
    });

    return true;
  }

  function reiniciarFluxo() {
    estado.etapa = 1;
    estado.atracaoSelecionada = null;
    estado.dataSelecionada = null;
    estado.horarioSelecionado = null;
    estado.bandejaBilhetes = [];
    estado.titular = { nome: '', email: '', doc: '', acessibilidade: [] };
    if (dom.inputNome) dom.inputNome.value = '';
    if (dom.inputEmail) dom.inputEmail.value = '';
    if (dom.inputDoc) dom.inputDoc.value = '';
    if (dom.voucherTicketsDeck) dom.voucherTicketsDeck.innerHTML = '';
    if (dom.groupNome) dom.groupNome.hidden = false;
    if (dom.inputNome) dom.inputNome.required = true;
    exibirAlertaFluxo('');
    renderizarListaAtracoes();
    renderizarBandejaBilhetes();
    atualizarResumo();
    irParaEtapa(1);
  }
  function init() {
    if (dom.filterTabs) {
      dom.filterTabs.addEventListener('click', function (e) {
        const btn = e.target.closest('.ing-tab-btn');
        if (!btn) return;
        dom.filterTabs.querySelectorAll('.ing-tab-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        estado.filtroTipo = btn.getAttribute('data-filter') || 'todos';
        renderizarListaAtracoes();
      });
    }

    if (dom.inputBuscaAtracao) {
      dom.inputBuscaAtracao.addEventListener('input', function (e) {
        estado.termoBusca = e.target.value;
        renderizarListaAtracoes();
      });
    }

    if (dom.inputDoc) {
      dom.inputDoc.addEventListener('input', function () {
        dom.inputDoc.value = formatarMascaraCpf(dom.inputDoc.value);
      });
    }

    dom.stepItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const alvo = parseInt(item.getAttribute('data-step'), 10);
        if (alvo && alvo < estado.etapa && estado.etapa < 5) {
          irParaEtapa(alvo);
        }
      });
    });

    if (dom.btnAdicionarGratis) {
      dom.btnAdicionarGratis.addEventListener('click', function () {
        adicionarBilheteBandeja('gratuito', 'Ingresso Gratuito', 0);
      });
    }
    if (dom.btnAdicionarInteira) {
      dom.btnAdicionarInteira.addEventListener('click', function () {
        adicionarBilheteBandeja('inteira', 'Ingresso Inteira', 30);
      });
    }
    if (dom.btnAdicionarMeia) {
      dom.btnAdicionarMeia.addEventListener('click', function () {
        adicionarBilheteBandeja('meia', 'Meia-Entrada', 15);
      });
    }

    if (dom.btnPrev) dom.btnPrev.addEventListener('click', function () { irParaEtapa(estado.etapa - 1); });
    if (dom.btnNext) dom.btnNext.addEventListener('click', function () { irParaEtapa(estado.etapa + 1); });
    if (dom.btnPrintVoucher) dom.btnPrintVoucher.addEventListener('click', function () { window.print(); });
    if (dom.btnResetFlow) dom.btnResetFlow.addEventListener('click', reiniciarFluxo);

    const parametroAtracao = obterParametroAtracao();
    estado.atracaoSelecionada = obterAtracaoDaUrl();

    renderizarOpcoesCotaVisitante();
    renderizarListaAtracoes();
    renderizarBandejaBilhetes();
    atualizarResumo();
    atualizarExibicaoCota('padrao');
    irParaEtapa(1);
    window.setInterval(verificarAtualizacaoDisponibilidade, 60000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) verificarAtualizacaoDisponibilidade();
    });
    window.addEventListener('ccbb:disponibilidade-atualizada', verificarAtualizacaoDisponibilidade);

    if (estado.atracaoSelecionada) {
      atualizarBotoesDisponiveisPorAtividade(estado.atracaoSelecionada);
      atualizarResumo();
      irParaEtapa(2);
      exibirAlertaFluxo('Atividade pré-selecionada: ' + estado.atracaoSelecionada.titulo + '. Escolha o dia e o horário.', 'info');
      const primeiroDia = dom.datesGrid
        ? dom.datesGrid.querySelector('.ing-date-btn:not([disabled])')
        : null;
      if (primeiroDia) primeiroDia.focus();
    } else if (parametroAtracao) {
      exibirAlertaFluxo('Não encontramos a atividade "' + parametroAtracao + '". Escolha uma opção abaixo.');
      if (dom.inputBuscaAtracao) dom.inputBuscaAtracao.focus();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
