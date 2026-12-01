# Relatório de pontos fora da regra

- **Projeto:** Vitrine 2.0 — Museu CCBB
- **Data da análise:** 30/11/2026
**Escopo:** aplicação no repositório e os dois PDFs fornecidos:

- [Projeto Integrador – Vitrine 2.0 Museu CCBB.pdf](<./Projeto Integrador – Vitrine 2.0 Museu CCBB.pdf>) — rascunho-base de requisitos.
- [Prova final · (QUANDO ESTIVER CLIENTE ENTENDA MUSEU.pdf](<./Prova final · (QUANDO ESTIVER CLIENTE ENTENDA MUSEU.pdf>) — regras e rubrica da entrega final.

## Achados

### 1. RF03 — disponibilidade de datas e horários não é atualizada automaticamente

**Impacto: alto.**

O RF03 pede atualização automática dos dias e horários disponíveis, sem recarregar a página e sem apagar o formulário (rascunho, p. 4; instrução da versão 2.0, PDF final, p. 2). A tela cria uma janela fixa de 14 dias a partir da data atual e desabilita apenas as terças-feiras. Para horários, filtra as sessões somente pelo ID da atração e pela existência de hora; o campo `data` da sessão e a data selecionada não entram no filtro. Também não há mecanismo de atualização periódica.

Com isso, datas futuras podem exibir horários de sessões antigas ou indisponíveis. O texto em “Como fizemos” reduz o requisito a escolher data e horário sem recarregar, o que não comprova atualização automática ([index.html](./index.html#L292)).

**Evidências:** [Js/ingressos.js](./Js/ingressos.js#L425), [Js/ingressos.js](./Js/ingressos.js#L472), [Js/dados.js](./Js/dados.js#L725).

**Ajuste necessário:** derivar datas e horários das sessões disponíveis, filtrar também pela data selecionada e atualizar a lista sem perder os dados já preenchidos.

### 2. RF05 — fechamento não distingue os bilhetes do dia

**Impacto: médio.**

O fechamento calcula o total pela quantidade de todos os bilhetes carregados em memória (`estado.bilhetes.length`). Os cinco registros de exemplo em `Js/dados.js` não têm campo de data, e a estrutura carregada não permite separar bilhetes por dia. Assim, embora o cálculo da diferença entre o total e a contagem dos andares funcione, o total apresentado como “bilhetes ativos hoje” não é comprovadamente o total daquele dia, como pede o RF05 e a proposta de entidade “Registro diário” (rascunho, pp. 4–5).

**Evidências:** [Js/gestao.js](./Js/gestao.js#L173), [Js/gestao.js](./Js/gestao.js#L481), [Js/gestao.js](./Js/gestao.js#L538), [Js/dados.js](./Js/dados.js#L1126).

**Ajuste necessário:** incluir data no registro do bilhete e calcular o fechamento para a data operacional selecionada.

### 3. Emissão pública não alimenta a consulta nem o fechamento da recepção

**Impacto: médio; confirmar o comportamento esperado.**

Ao concluir a emissão na bilheteria, o código monta o voucher e o QR, mas não adiciona o bilhete a `dados.bilhetes`. Já a recepção carrega sua lista exclusivamente desse array. Portanto, uma emissão feita em `ingressos.html` não aparece na consulta de bilhetes nem entra no fechamento da recepção. Isso deixa RF02/RF05 desconectados do fluxo público, caso ambos devam representar a mesma operação.

**Evidências:** [Js/ingressos.js](./Js/ingressos.js#L655), [Js/gestao.js](./Js/gestao.js#L173).

**Ajuste necessário:** esclarecer essa fronteira no escopo do protótipo ou compartilhar o registro entre os fluxos dentro das limitações exigidas (sem backend e sem `localStorage`).
