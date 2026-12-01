(function () {
  'use strict';

  if (typeof dados === 'undefined') {
    console.error('Objeto "dados" não encontrado. Verifique a importação de dados.js.');
    return;
  }

  const ITENS_POR_PAGINA = 20;

  const COTAS_META = {
    padrao: { label: 'Cota Geral', badgeClass: 'ing-badge--cota-padrao' },
    menor: { label: 'Cota Menor', badgeClass: 'ing-badge--cota-menor' },
    estrangeiro: { label: 'Cota Estrangeiro', badgeClass: 'ing-badge--cota-estrangeiro' },
    fila: { label: 'Cota Fila', badgeClass: 'ing-badge--cota-fila' }
  };

  const estado = {
    sessaoAtiva: false,
    adminLogado: null,
    bilhetes: [],
    proximoIdNum: 1001,
    termoBusca: '',
    filtroCota: 'todos',
    paginaAtual: 1,
    visaoAtiva: 'rf02',
    ultimoCancelado: null
  };

  const dom = {
    loginGate: document.getElementById('gestao-login-gate'),
    loginForm: document.getElementById('gestao-login-form'),
    inputLoginUsuario: document.getElementById('login-usuario'),
    inputLoginSenha: document.getElementById('login-senha'),
    btnToggleSenha: document.getElementById('btn-toggle-senha'),
    loginErro: document.getElementById('login-erro'),
    conteudoProtegido: document.getElementById('gestao-conteudo-protegido'),
    sessionBar: document.getElementById('gestao-session-bar'),
    adminNomeBadge: document.getElementById('gestao-admin-nome'),
    btnLogoutAdmin: document.getElementById('btn-logout-admin'),
    privilegePill: document.getElementById('gestao-privilege-pill'),
    balcaoForm: document.getElementById('gestao-balcao-form'),
    selectBalcaoAtracao: document.getElementById('balcao-atracao'),
    selectBalcaoCota: document.getElementById('balcao-cota'),
    selectBalcaoTipo: document.getElementById('balcao-tipo-ingresso'),
    groupBalcaoTitular: document.getElementById('group-balcao-titular'),
    inputBalcaoTitular: document.getElementById('balcao-titular'),
    inputBalcaoQtd: document.getElementById('balcao-qtd'),
    balcaoFeedback: document.getElementById('balcao-feedback'),
    topNav: document.getElementById('gestao-top-nav'),
    navBadgeTotal: document.getElementById('nav-badge-total'),
    kpiTotalBilhetes: document.getElementById('kpi-total-bilhetes'),
    kpiTotalEducativo: document.getElementById('kpi-total-educativo'),
    kpiTotalEspeciais: document.getElementById('kpi-total-especiais'),
    viewSections: document.querySelectorAll('.ing-view-section'),
    inputBusca: document.getElementById('gestao-busca'),
    selectCota: document.getElementById('gestao-filtro-cota'),
    btnLimparFiltros: document.getElementById('btn-limpar-filtros'),
    undoBar: document.getElementById('gestao-undo-bar'),
    undoTexto: document.getElementById('gestao-undo-texto'),
    btnDesfazer: document.getElementById('btn-desfazer-cancelamento'),
    tabelaBody: document.getElementById('gestao-tabela-body'),
    btnAnterior: document.getElementById('btn-pagina-anterior'),
    btnProxima: document.getElementById('btn-proxima-pagina'),
    paginacaoInfo: document.getElementById('gestao-paginacao-info'),
    selectEduAtividade: document.getElementById('edu-atividade'),
    textareaEduLista: document.getElementById('edu-lista-nomes'),
    eduContadorLinhas: document.getElementById('edu-contador-linhas'),
    btnProcessarLote: document.getElementById('btn-processar-lote'),
    eduFeedback: document.getElementById('edu-feedback'),
    eduFeedbackTexto: document.getElementById('edu-feedback-texto'),
    btnIrParaBilhetes: document.getElementById('btn-ir-para-bilhetes'),
    inputDataFechamento: document.getElementById('fechamento-data'),
    totalEmitidosEl: document.getElementById('fechamento-total-emitidos'),
    inputContagemAndares: document.getElementById('fechamento-contagem-andares'),
    diferencaEl: document.getElementById('fechamento-diferenca'),
    statusTagEl: document.getElementById('fechamento-status-tag'),
    resumoCotasEl: document.getElementById('fechamento-resumo-cotas'),
    resumoTiposEl: document.getElementById('fechamento-resumo-tipos'),
    btnCopiarRelatorio: document.getElementById('btn-copiar-relatorio'),
    copyFeedbackEl: document.getElementById('fechamento-copy-feedback'),
    previewRelatorioEl: document.getElementById('fechamento-preview')
  };

  function adminTemPermissao(chave) {
    if (!estado.adminLogado) return false;
    if (!Array.isArray(estado.adminLogado.permissoes)) return true;
    return estado.adminLogado.permissoes.indexOf(chave) !== -1;
  }

  function obterDataAtualISO() {
    const agora = new Date();
    return agora.getFullYear() + '-' +
      String(agora.getMonth() + 1).padStart(2, '0') + '-' +
      String(agora.getDate()).padStart(2, '0');
  }

  function formatarDataISO(data) {
    if (!data) return '—';
    const partes = data.split('-');
    return partes.length === 3 ? partes[2] + '/' + partes[1] + '/' + partes[0] : data;
  }

  function persistirBilhetes(bilhetes) {
    try {
      window.CCBBBilhetesStore.salvar(bilhetes);
      return true;
    } catch (erro) {
      console.error('Não foi possível salvar as alterações dos bilhetes.', erro);
      alert('Não foi possível salvar as alterações. A operação não foi concluída.');
      return false;
    }
  }

  function atualizarCampoTitularBalcao() {
    const cota = dom.selectBalcaoCota ? dom.selectBalcaoCota.value : 'fila';
    const semNome = cota === 'fila' || cota === 'menor';

    if (dom.groupBalcaoTitular) dom.groupBalcaoTitular.hidden = semNome;
    if (dom.inputBalcaoTitular) {
      dom.inputBalcaoTitular.disabled = semNome;
      if (semNome) {
        dom.inputBalcaoTitular.value = '';
      } else {
        dom.inputBalcaoTitular.placeholder = 'Nome do visitante';
      }
    }
    const label = dom.groupBalcaoTitular && dom.groupBalcaoTitular.querySelector('label');
    if (label) label.textContent = 'Visitante (opcional)';
  }

  function atualizarTiposIngressoBalcao() {
    if (!dom.selectBalcaoTipo) return;
    const atracaoId = dom.selectBalcaoAtracao ? dom.selectBalcaoAtracao.value : '';
    const atracoes = Array.isArray(dados.atracoes) ? dados.atracoes : [];
    const atracaoObj = atracoes.find(function (a) { return a.id === atracaoId; }) || atracoes[0] || { ingressos: [] };
    const ehPago = Array.isArray(atracaoObj.ingressos) &&
      (atracaoObj.ingressos.indexOf('inteira') !== -1 || atracaoObj.ingressos.indexOf('meia') !== -1);

    dom.selectBalcaoTipo.innerHTML = '';
    if (ehPago) {
      const optInteira = document.createElement('option');
      optInteira.value = 'inteira';
      optInteira.textContent = 'Ingresso Inteira (R$ 30,00)';
      const optMeia = document.createElement('option');
      optMeia.value = 'meia';
      optMeia.textContent = 'Meia-Entrada (R$ 15,00)';
      dom.selectBalcaoTipo.appendChild(optInteira);
      dom.selectBalcaoTipo.appendChild(optMeia);
    } else {
      const optGratis = document.createElement('option');
      optGratis.value = 'gratuito';
      optGratis.textContent = 'Ingresso Gratuito';
      dom.selectBalcaoTipo.appendChild(optGratis);
    }
  }

  function popularFormularioBalcao() {
    const atracoes = Array.isArray(dados.atracoes) ? dados.atracoes : [];
    if (dom.selectBalcaoAtracao && atracoes.length > 0) {
      dom.selectBalcaoAtracao.innerHTML = '';
      atracoes.forEach(function (a) {
        const opt = document.createElement('option');
        opt.value = a.id;
        opt.textContent = a.titulo;
        dom.selectBalcaoAtracao.appendChild(opt);
      });
    }

    const cotas = Array.isArray(dados.cotas) ? dados.cotas : [];
    if (dom.selectBalcaoCota && cotas.length > 0) {
      dom.selectBalcaoCota.innerHTML = '';
      cotas.forEach(function (c) {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.exclusivaRecepcao ? (c.nome + ' - Exclusiva Recepção') : c.nome;
        if (c.id === 'fila') opt.selected = true;
        dom.selectBalcaoCota.appendChild(opt);
      });
    }
    atualizarTiposIngressoBalcao();
    atualizarCampoTitularBalcao();
  }

  function emitirBilheteBalcao(e) {
    e.preventDefault();
    if (!adminTemPermissao('emitir_balcao')) return;

    const atracaoId = dom.selectBalcaoAtracao ? dom.selectBalcaoAtracao.value : '';
    const cotaId = dom.selectBalcaoCota ? dom.selectBalcaoCota.value : 'fila';
    const tipoSel = dom.selectBalcaoTipo ? dom.selectBalcaoTipo.value : 'gratuito';
    const titularRaw = (cotaId === 'fila' || cotaId === 'menor' || !dom.inputBalcaoTitular)
      ? ''
      : dom.inputBalcaoTitular.value.trim();
    const qtdRaw = dom.inputBalcaoQtd ? parseInt(dom.inputBalcaoQtd.value, 10) : 1;
    const qtd = Math.max(1, Math.min(10, isNaN(qtdRaw) ? 1 : qtdRaw));

    const atracoes = Array.isArray(dados.atracoes) ? dados.atracoes : [];
    const atracaoObj = atracoes.find(function (a) { return a.id === atracaoId; }) || atracoes[0] || { titulo: 'Exposição CCBB São Paulo', ingressos: [] };
    let tipoNome = 'Ingresso Gratuito';
    let precoUnit = 0;
    if (tipoSel === 'inteira') {
      tipoNome = 'Ingresso Inteira';
      precoUnit = 30;
    } else if (tipoSel === 'meia') {
      tipoNome = 'Meia-Entrada';
      precoUnit = 15;
    }

    const horario = obterHorarioAtual();
    const dataHoje = obterDataAtualISO();

    const novos = [];
    for (let i = 0; i < qtd; i++) {
      const numSeq = estado.proximoIdNum++;
      const loc = 'CCBB-' + String(839000 + numSeq);
      let titular = 'Visitante Presencial #' + numSeq;
      if (cotaId === 'fila') {
        titular = 'Visitante Cota Fila (Portaria)';
      } else if (cotaId === 'menor') {
        titular = 'Cota Menor';
      } else if (titularRaw) {
        titular = qtd > 1 ? titularRaw + ' (' + (i + 1) + '/' + qtd + ')' : titularRaw;
      }

      novos.push({
        id: 'BIL-' + numSeq,
        localizador: loc,
        atracaoId: atracaoObj.id || '',
        atracaoTitulo: atracaoObj.titulo,
        dataVisita: dataHoje,
        cota: cotaId,
        titular: titular,
        tipoIngresso: tipoNome,
        preco: precoUnit,
        horarioEmissao: horario
      });
    }

    const listaAtualizada = novos.concat(estado.bilhetes);
    if (!persistirBilhetes(listaAtualizada)) return;
    estado.bilhetes = listaAtualizada;
    estado.paginaAtual = 1;
    if (dom.inputBalcaoTitular) dom.inputBalcaoTitular.value = '';
    if (dom.inputBalcaoQtd) dom.inputBalcaoQtd.value = '1';
    if (dom.inputDataFechamento) dom.inputDataFechamento.value = dataHoje;

    if (dom.balcaoFeedback) {
      dom.balcaoFeedback.hidden = false;
      dom.balcaoFeedback.textContent =
        qtd + 'x ' + tipoNome + ' emitido(s) no balcão para "' + atracaoObj.titulo + '" (' +
        (COTAS_META[cotaId] ? COTAS_META[cotaId].label : cotaId) + '). Total ativo: ' + estado.bilhetes.length + '.';
    }

    atualizarPaineis();
  }

  function resolverTituloAtracao(item) {
    if (item && item.atracaoTitulo) return item.atracaoTitulo;
    const atracoes = Array.isArray(dados.atracoes) ? dados.atracoes : [];
    if (item && item.atracaoId) {
      const encontrada = atracoes.find(function (a) { return a.id === item.atracaoId; });
      if (encontrada && encontrada.titulo) return encontrada.titulo;
    }
    return (atracoes[0] && atracoes[0].titulo) || 'Exposição CCBB São Paulo';
  }

  function carregarBilhetesDinamicos() {
    const origem = window.CCBBBilhetesStore.carregar();
    let maiorNum = estado.proximoIdNum - 1;
    const base = Array.isArray(dados.bilhetes) ? dados.bilhetes : [];
    base.concat(origem).forEach(function (item) {
      if (item && typeof item.id === 'string') {
        const m = item.id.match(/^BIL-(\d+)$/);
        if (m) {
          const n = parseInt(m[1], 10);
          if (n > maiorNum) maiorNum = n;
        }
      }
    });
    estado.proximoIdNum = Math.max(1006, maiorNum + 1);

    return origem.map(function (item, idx) {
      const cota = item.cota || 'padrao';
      const numSeq = idx + 1;
      const precoVal = typeof item.preco === 'number' ? item.preco : 0;
      const tipo = item.tipoIngresso || (
        precoVal === 30 ? 'Ingresso Inteira' :
        precoVal === 15 ? 'Meia-Entrada' :
        precoVal > 0 ? 'Ingresso Pago (tipo não informado)' : 'Ingresso Gratuito'
      );
      return {
        id: item.id || ('BIL-' + estado.proximoIdNum++),
        localizador: item.localizador || ('CCBB-' + String(840000 + numSeq)),
        atracaoId: item.atracaoId || '',
        atracaoTitulo: resolverTituloAtracao(item),
        dataVisita: item.dataVisita || '',
        horarioVisita: item.horarioVisita || '',
        cota: cota,
        titular: item.titular || (cota === 'fila' ? 'Visitante Cota Fila' : (cota === 'menor' ? 'Cota Menor' : 'Visitante ' + numSeq)),
        tipoIngresso: tipo,
        preco: precoVal,
        horarioEmissao: item.horarioEmissao || obterHorarioAtual()
      };
    });
  }

  function obterDataOperacionalPadrao() {
    const hoje = obterDataAtualISO();
    const temHoje = estado.bilhetes.some(function (b) { return b.dataVisita === hoje; });
    if (temHoje) return hoje;
    const primeiroComData = estado.bilhetes.find(function (b) { return Boolean(b.dataVisita); });
    return primeiroComData ? primeiroComData.dataVisita : hoje;
  }

  function gerarLocalizadorLote() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let codigo = 'CCBB-EDU-';
    for (let i = 0; i < 4; i++) {
      codigo += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return codigo;
  }

  function obterHorarioAtual() {
    const agora = new Date();
    return String(agora.getHours()).padStart(2, '0') + ':' + String(agora.getMinutes()).padStart(2, '0');
  }

  function popularAtividadesEducativo() {
    if (!dom.selectEduAtividade || !dados.atividades) return;
    const educativas = dados.atividades.filter(function (a) {
      return a.atracaoId === 'educativo';
    });
    if (educativas.length === 0) return;

    dom.selectEduAtividade.innerHTML = '';
    educativas.forEach(function (ativ) {
      const opt = document.createElement('option');
      opt.value = ativ.titulo;
      opt.textContent = ativ.capacidade
        ? ativ.titulo + ' — até ' + ativ.capacidade + ' pessoas'
        : ativ.titulo;
      dom.selectEduAtividade.appendChild(opt);
    });
  }

  function filtrarBilhetes() {
    const termo = estado.termoBusca.toLowerCase().trim();
    const cota = estado.filtroCota;

    return estado.bilhetes.filter(function (b) {
      const matchCota = cota === 'todos' || b.cota === cota;
      if (!matchCota) return false;
      if (!termo) return true;

      const cotaLabel = (COTAS_META[b.cota] ? COTAS_META[b.cota].label : b.cota).toLowerCase();
      const dataBr = formatarDataISO(b.dataVisita).toLowerCase();

      return (
        b.titular.toLowerCase().includes(termo) ||
        b.localizador.toLowerCase().includes(termo) ||
        b.atracaoTitulo.toLowerCase().includes(termo) ||
        b.tipoIngresso.toLowerCase().includes(termo) ||
        cotaLabel.includes(termo) ||
        dataBr.includes(termo)
      );
    });
  }

  function atualizarBotaoLimparFiltros() {
    if (!dom.btnLimparFiltros) return;
    const temFiltro = estado.termoBusca.trim().length > 0 || estado.filtroCota !== 'todos';
    dom.btnLimparFiltros.hidden = !temFiltro;
  }

  function limparFiltros() {
    estado.termoBusca = '';
    estado.filtroCota = 'todos';
    estado.paginaAtual = 1;
    if (dom.inputBusca) dom.inputBusca.value = '';
    if (dom.selectCota) dom.selectCota.value = 'todos';
    atualizarBotaoLimparFiltros();
    renderizarTabela();
  }

  function renderizarTabela() {
    if (!dom.tabelaBody) return;

    atualizarBotaoLimparFiltros();

    const listaFiltrada = filtrarBilhetes();
    const totalItens = listaFiltrada.length;
    const totalPaginas = Math.ceil(totalItens / ITENS_POR_PAGINA) || 1;

    if (estado.paginaAtual > totalPaginas) {
      estado.paginaAtual = totalPaginas;
    }
    if (estado.paginaAtual < 1) {
      estado.paginaAtual = 1;
    }

    const inicio = (estado.paginaAtual - 1) * ITENS_POR_PAGINA;
    const fim = inicio + ITENS_POR_PAGINA;
    const itensDaPagina = listaFiltrada.slice(inicio, fim);

    dom.tabelaBody.innerHTML = '';

    if (itensDaPagina.length === 0) {
      const trVazio = document.createElement('tr');
      const tdVazio = document.createElement('td');
      tdVazio.colSpan = 8;
      tdVazio.className = 'ing-table-empty';
      tdVazio.textContent = 'Nenhum bilhete encontrado com os filtros atuais.';
      trVazio.appendChild(tdVazio);
      dom.tabelaBody.appendChild(trVazio);
    } else {
      const frag = document.createDocumentFragment();

      itensDaPagina.forEach(function (bilhete) {
        const tr = document.createElement('tr');
        const cotaInfo = COTAS_META[bilhete.cota] || COTAS_META.padrao;

        const tdLoc = document.createElement('td');
        const spanLoc = document.createElement('span');
        spanLoc.className = 'ing-locator-code';
        spanLoc.textContent = bilhete.localizador;
        tdLoc.appendChild(spanLoc);

        const tdTitular = document.createElement('td');
        tdTitular.className = 'ing-cell-titular';
        tdTitular.textContent = bilhete.titular;

        const tdAtracao = document.createElement('td');
        tdAtracao.textContent = bilhete.atracaoTitulo;

        const tdData = document.createElement('td');
        tdData.textContent = formatarDataISO(bilhete.dataVisita);

        const tdCota = document.createElement('td');
        const badgeCota = document.createElement('span');
        badgeCota.className = 'ing-badge ' + cotaInfo.badgeClass;
        badgeCota.textContent = cotaInfo.label;
        tdCota.appendChild(badgeCota);

        const tdTipo = document.createElement('td');
        tdTipo.textContent = bilhete.preco > 0
          ? bilhete.tipoIngresso + ' (R$ ' + bilhete.preco.toFixed(2).replace('.', ',') + ')'
          : bilhete.tipoIngresso;

        const tdHora = document.createElement('td');
        tdHora.className = 'ing-cell-hora';
        tdHora.textContent = bilhete.horarioEmissao;

        const tdAcao = document.createElement('td');
        if (adminTemPermissao('cancelar_bilhete')) {
          const btnCancelar = document.createElement('button');
          btnCancelar.type = 'button';
          btnCancelar.className = 'ing-btn-cancelar-bilhete';
          btnCancelar.textContent = 'Cancelar';
          btnCancelar.setAttribute('aria-label', 'Cancelar bilhete ' + bilhete.localizador + ' de ' + bilhete.titular);
          btnCancelar.addEventListener('click', function () {
            cancelarBilhete(bilhete.id);
          });
          tdAcao.appendChild(btnCancelar);
        } else {
          const spanRestrito = document.createElement('span');
          spanRestrito.className = 'ing-table-restricted';
          spanRestrito.title = 'O cancelamento de bilhetes é privilégio exclusivo do Administrador Geral';
          spanRestrito.textContent = 'Somente Adm';
          tdAcao.appendChild(spanRestrito);
        }

        tr.appendChild(tdLoc);
        tr.appendChild(tdTitular);
        tr.appendChild(tdAtracao);
        tr.appendChild(tdData);
        tr.appendChild(tdCota);
        tr.appendChild(tdTipo);
        tr.appendChild(tdHora);
        tr.appendChild(tdAcao);

        frag.appendChild(tr);
      });

      dom.tabelaBody.appendChild(frag);
    }

    if (dom.paginacaoInfo) {
      if (totalItens === 0) {
        dom.paginacaoInfo.textContent = 'Exibindo 0 de 0 bilhetes · Página 1 de 1';
      } else {
        const exibindoDe = inicio + 1;
        const exibindoAte = inicio + itensDaPagina.length;
        dom.paginacaoInfo.textContent =
          'Exibindo ' + exibindoDe + '–' + exibindoAte + ' de ' + totalItens +
          ' bilhetes · Página ' + estado.paginaAtual + ' de ' + totalPaginas;
      }
    }

    if (dom.btnAnterior) {
      dom.btnAnterior.disabled = estado.paginaAtual <= 1;
    }
    if (dom.btnProxima) {
      dom.btnProxima.disabled = estado.paginaAtual >= totalPaginas;
    }
  }

  function cancelarBilhete(idBilhete) {
    if (!adminTemPermissao('cancelar_bilhete')) return;
    const indice = estado.bilhetes.findIndex(function (b) {
      return b.id === idBilhete;
    });
    if (indice === -1) return;

    const removido = estado.bilhetes[indice];
    const listaAtualizada = estado.bilhetes.filter(function (b) {
      return b.id !== idBilhete;
    });
    if (!persistirBilhetes(listaAtualizada)) return;
    estado.ultimoCancelado = { bilhete: removido, indice: indice };
    estado.bilhetes = listaAtualizada;

    if (dom.undoBar && dom.undoTexto) {
      dom.undoTexto.textContent =
        'Bilhete de ' + removido.titular + ' (' + removido.localizador + ') cancelado.';
      dom.undoBar.hidden = false;
    }

    atualizarPaineis();
  }

  function desfazerCancelamento() {
    if (!estado.ultimoCancelado) return;
    const item = estado.ultimoCancelado;
    const listaAtualizada = estado.bilhetes.slice();
    const pos = Math.min(item.indice, listaAtualizada.length);
    listaAtualizada.splice(pos, 0, item.bilhete);
    if (!persistirBilhetes(listaAtualizada)) return;
    estado.bilhetes = listaAtualizada;
    estado.ultimoCancelado = null;

    if (dom.undoBar) {
      dom.undoBar.hidden = true;
    }

    atualizarPaineis();
  }

  function extrairNomesLista(texto) {
    return texto
      .split(/\r?\n/)
      .map(function (linha) { return linha.trim(); })
      .filter(function (linha) { return linha.length > 0; });
  }

  function atualizarContadorLinhasEducativo() {
    if (!dom.textareaEduLista || !dom.eduContadorLinhas) return;
    const nomes = extrairNomesLista(dom.textareaEduLista.value);
    dom.eduContadorLinhas.textContent = nomes.length === 1
      ? '1 participante na lista'
      : nomes.length + ' participantes na lista';
  }

  function processarLoteEducativo() {
    if (!dom.textareaEduLista) return;
    const nomes = extrairNomesLista(dom.textareaEduLista.value);

    if (nomes.length === 0) {
      alert('Insira pelo menos um nome na lista (um participante por linha).');
      dom.textareaEduLista.focus();
      return;
    }

    const atividade = dom.selectEduAtividade ? dom.selectEduAtividade.value : 'Visita Educativa Mediada';
    const localizadorLote = gerarLocalizadorLote();
    const horario = obterHorarioAtual();

    const novosBilhetes = nomes.map(function (nomeParticipante) {
      return {
        id: 'BIL-' + estado.proximoIdNum++,
        localizador: localizadorLote,
        atracaoTitulo: 'CCBB Educativo — ' + atividade,
        dataVisita: obterDataAtualISO(),
        cota: 'padrao',
        titular: nomeParticipante,
        tipoIngresso: 'Gratuito (Educativo)',
        preco: 0,
        horarioEmissao: horario
      };
    });

    const listaAtualizada = novosBilhetes.concat(estado.bilhetes);
    if (!persistirBilhetes(listaAtualizada)) return;
    estado.bilhetes = listaAtualizada;
    estado.paginaAtual = 1;
    estado.ultimoCancelado = null;
    if (dom.undoBar) dom.undoBar.hidden = true;

    dom.textareaEduLista.value = '';
    atualizarContadorLinhasEducativo();

    if (dom.eduFeedback && dom.eduFeedbackTexto) {
      dom.eduFeedback.hidden = false;
      dom.eduFeedbackTexto.textContent =
        nomes.length + ' participante(s) registrado(s) em "' + atividade +
        '" com o localizador ' + localizadorLote + '. Total atualizado para ' +
        estado.bilhetes.length + ' bilhetes.';
    }

    atualizarPaineis();
  }

  function calcularResumoOperacional(bilhetes) {
    const porCota = { padrao: 0, menor: 0, estrangeiro: 0, fila: 0 };
    const porTipoIngresso = Object.create(null);
    let educativo = 0;
    const lista = Array.isArray(bilhetes) ? bilhetes : estado.bilhetes;

    lista.forEach(function (b) {
      if (Object.prototype.hasOwnProperty.call(porCota, b.cota)) {
        porCota[b.cota]++;
      }
      const tipoIngresso = normalizarTipoIngresso(b);
      porTipoIngresso[tipoIngresso] = (porTipoIngresso[tipoIngresso] || 0) + 1;
      if (
        b.tipoIngresso === 'Gratuito (Educativo)' ||
        (b.atracaoTitulo && b.atracaoTitulo.indexOf('Educativo') !== -1)
      ) {
        educativo++;
      }
    });

    return {
      porCota: porCota,
      porTipoIngresso: porTipoIngresso,
      educativo: educativo,
      especiais: porCota.menor + porCota.estrangeiro + porCota.fila
    };
  }

  function normalizarTipoIngresso(bilhete) {
    const tipo = String(bilhete.tipoIngresso || '').trim();
    const tipoNormalizado = tipo.toLocaleLowerCase('pt-BR');
    const aliases = {
      'ingresso inteira': 'Ingresso Inteira',
      inteira: 'Ingresso Inteira',
      'meia-entrada': 'Meia-Entrada',
      'meia entrada': 'Meia-Entrada',
      meia: 'Meia-Entrada',
      'gratuito (educativo)': 'Gratuito (Educativo)',
      'ingresso gratuito': 'Ingresso Gratuito',
      gratuito: 'Ingresso Gratuito'
    };
    if (Object.prototype.hasOwnProperty.call(aliases, tipoNormalizado)) {
      return aliases[tipoNormalizado];
    }
    if (tipo) return tipo;

    const preco = Number(bilhete.preco) || 0;
    if (preco === 30) return 'Ingresso Inteira';
    if (preco === 15) return 'Meia-Entrada';
    return preco > 0 ? 'Ingresso Pago (tipo não informado)' : 'Ingresso Gratuito';
  }

  function montarRelatorioTexto(totalEmitidos, contagemAndaresRaw, dataVisita) {
    const dataRelatorio = dataVisita || obterDataAtualISO();
    const bilhetesDoDia = estado.bilhetes.filter(function (bilhete) {
      return bilhete.dataVisita === dataRelatorio;
    });
    const resumo = calcularResumoOperacional(bilhetesDoDia);
    const porCota = resumo.porCota;
    const tiposOrdenados = Object.keys(resumo.porTipoIngresso).sort(function (a, b) {
      return a.localeCompare(b, 'pt-BR');
    });
    const temContagem = contagemAndaresRaw !== '';
    const contagemAndares = temContagem ? Math.max(0, parseInt(contagemAndaresRaw, 10) || 0) : null;
    const diferenca = temContagem ? (totalEmitidos - contagemAndares) : null;

    let diagnostico = 'Contagem dos andares não informada';
    if (diferenca !== null) {
      if (diferenca === 0) {
        diagnostico = 'Fluxo perfeitamente conciliado';
      } else if (diferenca > 0) {
        diagnostico = diferenca + ' visitante(s) com bilhete ainda circulando ou saída pendente';
      } else {
        diagnostico = 'Alerta: ' + Math.abs(diferenca) + ' pessoa(s) contadas nos andares a mais que bilhetes emitidos';
      }
    }

    return [
      'FECHAMENTO DIÁRIO — CCBB SÃO PAULO',
      'Data: ' + formatarDataISO(dataRelatorio) + ' às ' + obterHorarioAtual(),
      '',
      'Bilhetes emitidos: ' + totalEmitidos,
      '• Cota Geral: ' + porCota.padrao,
      '• Cota Menor: ' + porCota.menor,
      '• Cota Estrangeiro: ' + porCota.estrangeiro,
      '• Cota Fila: ' + porCota.fila,
      '',
      'Por tipo de ingresso:',
      ...(tiposOrdenados.length
        ? tiposOrdenados.map(function (tipo) { return '• ' + tipo + ': ' + resumo.porTipoIngresso[tipo]; })
        : ['• Nenhum ingresso emitido.']),
      '',
      'Contagem nos andares: ' + (temContagem ? contagemAndares : 'Não informada'),
      'Diferença: ' + (diferenca !== null ? diferenca : 'Pendente'),
      'Situação: ' + diagnostico
    ].join('\n');
  }

  function atualizarFechamento() {
    const dataSelecionada = dom.inputDataFechamento && dom.inputDataFechamento.value
      ? dom.inputDataFechamento.value
      : obterDataAtualISO();
    const bilhetesDoDia = estado.bilhetes.filter(function (bilhete) {
      return bilhete.dataVisita === dataSelecionada;
    });
    const totalEmitidos = bilhetesDoDia.length;
    const resumo = calcularResumoOperacional(bilhetesDoDia);

    if (dom.totalEmitidosEl) {
      dom.totalEmitidosEl.textContent = totalEmitidos;
    }

    if (dom.resumoCotasEl) {
      dom.resumoCotasEl.innerHTML = '';
      Object.keys(COTAS_META).forEach(function (chave) {
        const chip = document.createElement('span');
        chip.className = 'ing-badge ' + COTAS_META[chave].badgeClass;
        chip.textContent = COTAS_META[chave].label + ': ' + resumo.porCota[chave];
        dom.resumoCotasEl.appendChild(chip);
      });
    }

    if (dom.resumoTiposEl) {
      dom.resumoTiposEl.innerHTML = '';
      Object.keys(resumo.porTipoIngresso).sort(function (a, b) {
        return a.localeCompare(b, 'pt-BR');
      }).forEach(function (tipo) {
        const chip = document.createElement('span');
        chip.className = 'ing-badge ing-badge--tipo';
        const nomeTipo = document.createElement('span');
        nomeTipo.textContent = tipo;
        chip.appendChild(nomeTipo);
        chip.appendChild(document.createTextNode(': ' + resumo.porTipoIngresso[tipo]));
        dom.resumoTiposEl.appendChild(chip);
      });
    }

    const raw = dom.inputContagemAndares ? dom.inputContagemAndares.value.trim() : '';

    if (dom.statusTagEl) {
      dom.statusTagEl.classList.remove('ing-status-tag--ok', 'ing-status-tag--atencao', 'ing-status-tag--alerta');

      if (raw === '') {
        if (dom.diferencaEl) dom.diferencaEl.textContent = '—';
        dom.statusTagEl.classList.add('ing-status-tag--atencao');
        dom.statusTagEl.textContent = 'Informe a contagem dos andares para conferir o fechamento.';
      } else {
        const contagemAndares = Math.max(0, parseInt(raw, 10) || 0);
        if (dom.inputContagemAndares && String(contagemAndares) !== raw && Number(raw) < 0) {
          dom.inputContagemAndares.value = String(contagemAndares);
        }

        const diferenca = totalEmitidos - contagemAndares;
        if (dom.diferencaEl) {
          dom.diferencaEl.textContent = diferenca > 0 ? '+' + diferenca : String(diferenca);
        }

        if (diferenca === 0) {
          dom.statusTagEl.classList.add('ing-status-tag--ok');
          dom.statusTagEl.textContent = 'Fluxo perfeitamente conciliado';
        } else if (diferenca > 0) {
          dom.statusTagEl.classList.add('ing-status-tag--atencao');
          dom.statusTagEl.textContent = diferenca + ' visitante(s) com bilhete ainda circulando ou saída pendente';
        } else {
          dom.statusTagEl.classList.add('ing-status-tag--alerta');
          dom.statusTagEl.textContent = 'Alerta: ' + Math.abs(diferenca) + ' pessoa(s) contadas nos andares a mais que bilhetes emitidos';
        }
      }
    }

    if (dom.previewRelatorioEl) {
      dom.previewRelatorioEl.textContent = montarRelatorioTexto(totalEmitidos, raw, dataSelecionada);
    }
  }

  function copiarRelatorioEmail() {
    const raw = dom.inputContagemAndares ? dom.inputContagemAndares.value.trim() : '';
    if (raw === '') {
      alert('Informe a contagem dos andares antes de copiar o resumo.');
      if (dom.inputContagemAndares) dom.inputContagemAndares.focus();
      return;
    }

    const dataSelecionada = dom.inputDataFechamento && dom.inputDataFechamento.value
      ? dom.inputDataFechamento.value
      : obterDataAtualISO();
    const bilhetesDoDia = estado.bilhetes.filter(function (bilhete) {
      return bilhete.dataVisita === dataSelecionada;
    });
    const relatorioTexto = montarRelatorioTexto(bilhetesDoDia.length, raw, dataSelecionada);

    function mostrarConfirmacao(msg) {
      if (!dom.copyFeedbackEl) return;
      dom.copyFeedbackEl.hidden = false;
      dom.copyFeedbackEl.textContent = msg;
    }

    function tentarFallback() {
      let copiadoExec = false;
      try {
        const aux = document.createElement('textarea');
        aux.value = relatorioTexto;
        aux.setAttribute('readonly', '');
        aux.style.position = 'fixed';
        aux.style.opacity = '0';
        document.body.appendChild(aux);
        aux.select();
        copiadoExec = document.execCommand('copy');
        document.body.removeChild(aux);
      } catch (err) {
        copiadoExec = false;
      }

      if (copiadoExec) {
        mostrarConfirmacao('Resumo copiado. Agora você pode colar diretamente no e-mail.');
      } else {
        window.prompt('Copie o resumo abaixo (Ctrl+C):', relatorioTexto);
      }
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(relatorioTexto)
        .then(function () {
          mostrarConfirmacao('Resumo copiado. Agora você pode colar diretamente no e-mail.');
        })
        .catch(function () {
          tentarFallback();
        });
    } else {
      tentarFallback();
    }
  }

  function alternarVisao(viewId) {
    estado.visaoAtiva = viewId;

    if (dom.topNav) {
      dom.topNav.querySelectorAll('.ing-top-tab').forEach(function (tab) {
        const selecionada = tab.getAttribute('data-view') === viewId;
        tab.classList.toggle('is-active', selecionada);
        tab.setAttribute('aria-selected', selecionada ? 'true' : 'false');
      });
    }

    dom.viewSections.forEach(function (section) {
      const deveExibir = viewId === 'todos' || section.id === 'view-' + viewId;
      section.classList.toggle('is-active', deveExibir);
    });
  }

  function atualizarIndicadores() {
    const resumo = calcularResumoOperacional(estado.bilhetes);
    if (dom.navBadgeTotal) dom.navBadgeTotal.textContent = estado.bilhetes.length;
    if (dom.kpiTotalBilhetes) dom.kpiTotalBilhetes.textContent = estado.bilhetes.length;
    if (dom.kpiTotalEducativo) dom.kpiTotalEducativo.textContent = resumo.educativo;
    if (dom.kpiTotalEspeciais) dom.kpiTotalEspeciais.textContent = resumo.especiais;
  }

  function atualizarPaineis() {
    atualizarIndicadores();
    renderizarTabela();
    atualizarFechamento();
  }

  function exibirErroLogin(mensagem) {
    if (!dom.loginErro) return;
    if (!mensagem) {
      dom.loginErro.hidden = true;
      dom.loginErro.textContent = '';
      return;
    }
    dom.loginErro.textContent = mensagem;
    dom.loginErro.hidden = false;
  }

  function alternarVisibilidadeSenha() {
    if (!dom.inputLoginSenha || !dom.btnToggleSenha) return;
    const visivel = dom.inputLoginSenha.type === 'text';
    dom.inputLoginSenha.type = visivel ? 'password' : 'text';
    dom.btnToggleSenha.setAttribute('aria-pressed', String(!visivel));
    dom.btnToggleSenha.setAttribute('aria-label', visivel ? 'Mostrar senha' : 'Ocultar senha');
  }

  function autenticarAdmin(e) {
    e.preventDefault();
    if (!dom.inputLoginUsuario || !dom.inputLoginSenha) return;

    const usuario = dom.inputLoginUsuario.value.trim();
    const senha = dom.inputLoginSenha.value;

    if (!usuario || !senha) {
      exibirErroLogin('Informe o usuário administrativo e a senha para continuar.');
      if (!usuario) {
        dom.inputLoginUsuario.focus();
      } else {
        dom.inputLoginSenha.focus();
      }
      return;
    }

    const listaAdmins = Array.isArray(dados.administradores) ? dados.administradores : [];
    const adminEncontrado = listaAdmins.find(function (item) {
      return item && String(item.usuario).trim() === usuario && String(item.senha) === senha;
    });

    if (!adminEncontrado) {
      exibirErroLogin('Usuário ou senha inválidos. Acesso restrito a administradores.');
      dom.inputLoginSenha.value = '';
      dom.inputLoginSenha.focus();
      return;
    }

    exibirErroLogin('');
    estado.sessaoAtiva = true;
    estado.adminLogado = adminEncontrado;

    if (dom.adminNomeBadge) {
      dom.adminNomeBadge.textContent = adminEncontrado.nome + ' · ' + adminEncontrado.cargo;
    }
    if (dom.privilegePill) {
      const podeCancelar = adminTemPermissao('cancelar_bilhete');
      dom.privilegePill.textContent = podeCancelar
        ? 'Alçada Total: Emissão de Balcão, Lote Educativo, Fechamento e Cancelamento'
        : 'Alçada Operacional: Emissão de Balcão e Lote (Cancelamento restrito ao Adm Geral)';
    }
    document.body.classList.remove('is-login');
    if (dom.sessionBar) dom.sessionBar.hidden = false;
    if (dom.loginGate) dom.loginGate.hidden = true;
    if (dom.conteudoProtegido) dom.conteudoProtegido.hidden = false;
    if (dom.loginForm) dom.loginForm.reset();
    atualizarPaineis();
  }

  function encerrarSessaoAdmin() {
    estado.sessaoAtiva = false;
    estado.adminLogado = null;
    document.body.classList.add('is-login');
    if (dom.conteudoProtegido) dom.conteudoProtegido.hidden = true;
    if (dom.sessionBar) dom.sessionBar.hidden = true;
    if (dom.loginGate) dom.loginGate.hidden = false;
    if (dom.balcaoFeedback) dom.balcaoFeedback.hidden = true;
    exibirErroLogin('');
    if (dom.inputLoginUsuario) dom.inputLoginUsuario.focus();
  }

  function sincronizarBilhetesSalvos() {
    try {
      const dataAnteriorPadrao = obterDataOperacionalPadrao();
      estado.bilhetes = carregarBilhetesDinamicos();
      if (dom.inputDataFechamento && (!dom.inputDataFechamento.value || dom.inputDataFechamento.value === dataAnteriorPadrao)) {
        dom.inputDataFechamento.value = obterDataOperacionalPadrao();
      }
      atualizarPaineis();
    } catch (erro) {
      console.error('Erro ao sincronizar bilhetes.', erro);
    }
  }

  function init() {
    try {
      estado.bilhetes = carregarBilhetesDinamicos();
    } catch (erro) {
      console.error('Não foi possível carregar os bilhetes salvos.', erro);
      exibirErroLogin('Não foi possível carregar os bilhetes. Atualize a página ou tente novamente.');
      return;
    }
    popularAtividadesEducativo();
    popularFormularioBalcao();
    if (dom.inputDataFechamento) {
      dom.inputDataFechamento.value = obterDataOperacionalPadrao();
      dom.inputDataFechamento.addEventListener('change', atualizarFechamento);
    }

    if (dom.balcaoForm) {
      dom.balcaoForm.addEventListener('submit', emitirBilheteBalcao);
    }
    if (dom.selectBalcaoAtracao) {
      dom.selectBalcaoAtracao.addEventListener('change', atualizarTiposIngressoBalcao);
    }
    if (dom.selectBalcaoCota) {
      dom.selectBalcaoCota.addEventListener('change', atualizarCampoTitularBalcao);
    }

    window.addEventListener('pageshow', sincronizarBilhetesSalvos);
    window.addEventListener('focus', sincronizarBilhetesSalvos);
    window.addEventListener('storage', sincronizarBilhetesSalvos);
    window.addEventListener('ccbb:bilhetes-sincronizados', sincronizarBilhetesSalvos);

    if (dom.loginForm) {
      dom.loginForm.addEventListener('submit', autenticarAdmin);
    }

    if (dom.btnToggleSenha) {
      dom.btnToggleSenha.addEventListener('click', alternarVisibilidadeSenha);
    }

    if (dom.btnLogoutAdmin) {
      dom.btnLogoutAdmin.addEventListener('click', encerrarSessaoAdmin);
    }

    if (dom.topNav) {
      dom.topNav.addEventListener('click', function (e) {
        const btn = e.target.closest('.ing-top-tab');
        if (!btn) return;
        const viewId = btn.getAttribute('data-view');
        if (viewId) alternarVisao(viewId);
      });
    }

    if (dom.inputBusca) {
      dom.inputBusca.addEventListener('input', function (e) {
        estado.termoBusca = e.target.value;
        estado.paginaAtual = 1;
        renderizarTabela();
      });
    }

    if (dom.selectCota) {
      dom.selectCota.addEventListener('change', function (e) {
        estado.filtroCota = e.target.value;
        estado.paginaAtual = 1;
        renderizarTabela();
      });
    }

    if (dom.btnLimparFiltros) {
      dom.btnLimparFiltros.addEventListener('click', limparFiltros);
    }

    if (dom.btnDesfazer) {
      dom.btnDesfazer.addEventListener('click', desfazerCancelamento);
    }

    if (dom.btnAnterior) {
      dom.btnAnterior.addEventListener('click', function () {
        if (estado.paginaAtual > 1) {
          estado.paginaAtual--;
          renderizarTabela();
        }
      });
    }

    if (dom.btnProxima) {
      dom.btnProxima.addEventListener('click', function () {
        const totalPaginas = Math.ceil(filtrarBilhetes().length / ITENS_POR_PAGINA) || 1;
        if (estado.paginaAtual < totalPaginas) {
          estado.paginaAtual++;
          renderizarTabela();
        }
      });
    }

    if (dom.textareaEduLista) {
      dom.textareaEduLista.addEventListener('input', atualizarContadorLinhasEducativo);
    }

    if (dom.btnProcessarLote) {
      dom.btnProcessarLote.addEventListener('click', processarLoteEducativo);
    }

    if (dom.btnIrParaBilhetes) {
      dom.btnIrParaBilhetes.addEventListener('click', function () {
        alternarVisao('rf02');
      });
    }

    if (dom.inputContagemAndares) {
      dom.inputContagemAndares.addEventListener('input', atualizarFechamento);
    }

    if (dom.btnCopiarRelatorio) {
      dom.btnCopiarRelatorio.addEventListener('click', copiarRelatorioEmail);
    }

    atualizarContadorLinhasEducativo();
    atualizarPaineis();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
