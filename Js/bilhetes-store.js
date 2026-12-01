(function (global) {
  'use strict';

  const CHAVE = 'ccbb-museu-bilhetes-v2';
  let memoriaFallback = null;
  const canal = typeof global.BroadcastChannel === 'function'
    ? new global.BroadcastChannel('ccbb-museu-bilhetes-sync-v2')
    : null;

  function obterBilhetesBase() {
    if (typeof dados === 'undefined' || !Array.isArray(dados.bilhetes)) {
      throw new Error('A lista base de bilhetes não está disponível.');
    }
    return dados.bilhetes.map(function (bilhete, indice) {
      if (!bilhete || typeof bilhete !== 'object') {
        throw new TypeError('A lista base contém um bilhete inválido.');
      }
      const id = typeof bilhete.id === 'string' && bilhete.id
        ? bilhete.id
        : 'BIL-BASE-' + (indice + 1);
      return Object.assign({}, bilhete, { id: id });
    });
  }

  function lerTextoArmazenado() {
    try {
      const texto = global.sessionStorage.getItem(CHAVE);
      if (texto !== null) return texto;
    } catch (e) {}
    return memoriaFallback;
  }

  function gravarTextoArmazenado(texto) {
    memoriaFallback = texto;
    try {
      global.sessionStorage.setItem(CHAVE, texto);
    } catch (e) {}
  }

  function validarAlteracoes(alteracoes) {
    return Boolean(
      alteracoes &&
      alteracoes.versao === 2 &&
      Array.isArray(alteracoes.novos) &&
      Array.isArray(alteracoes.removidos)
    );
  }

  function lerAlteracoes() {
    const texto = lerTextoArmazenado();
    if (!texto) return { versao: 2, novos: [], removidos: [] };
    try {
      const alteracoes = JSON.parse(texto);
      if (validarAlteracoes(alteracoes)) return alteracoes;
    } catch (e) {}
    return { versao: 2, novos: [], removidos: [] };
  }

  function carregar() {
    const base = obterBilhetesBase();
    const alteracoes = lerAlteracoes();
    const removidos = new Set(alteracoes.removidos);
    return alteracoes.novos.concat(base.filter(function (bilhete) {
      return !removidos.has(bilhete.id);
    }));
  }

  function salvar(bilhetes) {
    if (!Array.isArray(bilhetes)) {
      throw new TypeError('A lista de bilhetes precisa ser um array.');
    }

    const base = obterBilhetesBase();
    const idsBase = new Set(base.map(function (bilhete) { return bilhete.id; }));
    const idsAtuais = new Set();
    bilhetes.forEach(function (bilhete) {
      if (!bilhete || typeof bilhete.id !== 'string' || !bilhete.id) {
        throw new TypeError('Cada bilhete precisa ter um identificador válido.');
      }
      if (idsAtuais.has(bilhete.id)) {
        throw new TypeError('A lista contém identificadores de bilhete repetidos.');
      }
      idsAtuais.add(bilhete.id);
    });

    const alteracoes = {
      versao: 2,
      novos: bilhetes.filter(function (bilhete) { return !idsBase.has(bilhete.id); }),
      removidos: base
        .filter(function (bilhete) { return !idsAtuais.has(bilhete.id); })
        .map(function (bilhete) { return bilhete.id; })
    };
    const serializado = JSON.stringify(alteracoes);
    gravarTextoArmazenado(serializado);
    if (canal) {
      try {
        canal.postMessage({ tipo: 'bilhetes-atualizados', alteracoes: alteracoes });
      } catch (e) {}
    }
  }

  if (canal) {
    canal.addEventListener('message', function (ev) {
      if (ev && ev.data && ev.data.tipo === 'bilhetes-atualizados' && validarAlteracoes(ev.data.alteracoes)) {
        gravarTextoArmazenado(JSON.stringify(ev.data.alteracoes));
        global.dispatchEvent(new CustomEvent('ccbb:bilhetes-sincronizados'));
      }
    });
  }

  global.CCBBBilhetesStore = Object.freeze({
    carregar: carregar,
    salvar: salvar
  });
})(window);
