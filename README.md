# Vitrine 2.0 — Museu CCBB

Projeto Integrador 2026 do **Time Vértice**: uma vitrine digital para o Centro Cultural Banco do Brasil de São Paulo, com programação cultural, aquisição demonstrativa de ingressos e ferramentas de apoio à recepção.

> Este projeto é um protótipo acadêmico. Não é conectado aos sistemas oficiais do CCBB e não realiza emissão ou validação real de ingressos.

## Sobre o projeto

O projeto partiu de uma visita ao CCBB São Paulo e de uma conversa presencial com a recepcionista Letícia, realizada em 3 de outubro de 2026 e conduzida por Ryan Bernardes Jardim. A equipe investigou o fluxo de visitantes, as cotas de acesso e o processo de fechamento diário.

O problema observado era o trabalho manual para contar os bilhetes retirados, comparar esse número com as contagens feitas nos andares e enviar o resultado por e-mail. A proposta do protótipo é reunir informações para visitantes e representar, em uma interface, partes dos fluxos de bilheteria e recepção.

## Funcionalidades

- **Vitrine institucional:** apresenta o CCBB São Paulo, informações de visitação e atividades em destaque.
- **Programação:** exibe exposições, eventos e atividades a partir dos dados do projeto.
- **Aquisição demonstrativa de ingressos:** permite selecionar uma atividade, data, horário e cota, preencher os dados solicitados e gerar um voucher com QR Code.
- **Painel da recepção:** demonstra consulta e gestão de bilhetes, emissão no balcão, processamento de listas educativas e conferência de fechamento.
- **Idiomas:** interface com suporte a português (Brasil), inglês e espanhol.
- **Layout responsivo:** páginas adaptadas para diferentes tamanhos de tela.

### Requisitos funcionais representados

| Requisito | Fluxo demonstrado |
| --- | --- |
| RF01 | Remover um bilhete específico sem refazer a reserva. |
| RF02 | Consultar bilhetes emitidos, com paginação. |
| RF03 | Selecionar data e horário sem recarregar a página. |
| RF04 | Registrar em lote os participantes de grupos do Educativo. |
| RF05 | Comparar bilhetes emitidos com a contagem dos andares. |
| RF06 | Filtrar bilhetes por cota. |
| RF07 | Buscar atividades e bilhetes por texto. |

O relatório de pontos fora da regra descreve limitações identificadas na implementação desses requisitos.

## Time Vértice

| Integrante | Contribuições registradas no projeto |
| --- | --- |
| **João Pedro Arruda** | Navbar e hero do site, vídeo de animação, logo da guia e card de exposições com Lucas; tela de login com Gustavo. |
| **Lucas Pereira** | Footer, seção “Como fizemos” com Ryan e card de exposições com João. |
| **Ryan Bernardes Jardim** | Levantamento de requisitos e transcrição da entrevista; seção “Como fizemos” com Lucas e seção de ingressos com Gustavo. |
| **Gustavo Paquiel** | Pesquisa de dados para o array; seção de ingressos com Ryan e tela de login com João. |

O levantamento e a documentação da entrevista foram realizados coletivamente pelos integrantes.

## Tecnologias

- HTML5
- CSS3
- JavaScript sem frameworks

Não há dependências de terceiros, etapa de compilação ou instalação de pacotes. As fontes tipográficas são carregadas do Google Fonts quando há conexão com a internet; o restante do protótipo é servido pelos arquivos do próprio projeto.

## Executar localmente

### Com um servidor local

Na pasta raiz do projeto, inicie um servidor estático:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000/` no navegador. Também é possível usar a extensão Live Server do Visual Studio Code.

### Abrir diretamente

É possível abrir `index.html` no navegador. Para uma experiência mais consistente, especialmente ao navegar entre as páginas, prefira usar um servidor local.

## Páginas

| Arquivo | Descrição |
| --- | --- |
| `index.html` | Vitrine institucional, programação e informações para planejar a visita. |
| `ingressos.html` | Fluxo demonstrativo de seleção de atividade e emissão de voucher. |
| `gestao.html` | Painel demonstrativo da recepção. |

## Estrutura do projeto

```text
.
├── Css/                    # Folhas de estilo da interface
├── Js/
│   ├── dados.js            # Dados de atividades, unidades, cotas e bilhetes
│   ├── bilhetes-store.js   # Persistência demonstrativa dos bilhetes
│   ├── i18n.js             # Textos e troca de idioma
│   ├── gestao.js           # Comportamento do painel da recepção
│   ├── ingressos.js        # Fluxo de aquisição e voucher
│   ├── hero.js             # Interações da área de destaque
│   ├── vitrine.js          # Exibição da programação
│   └── footer.js           # Interações do rodapé
├── img/                    # Imagens, vídeos e demais recursos visuais
├── index.html
├── ingressos.html
├── gestao.html
└── relatorio-pontos-fora-da-regra.md
```

## Dados e armazenamento

`Js/dados.js` define o objeto global `dados`, utilizado pelas páginas. Ele é carregado antes dos scripts que consomem essas informações; mantenha essa ordem ao adicionar ou reorganizar scripts nas páginas HTML.

O armazenamento de alterações de bilhetes é feito no `sessionStorage` do navegador. Como não existe backend ou banco de dados, os dados são locais à sessão do navegador e não são sincronizados entre dispositivos ou usuários.

## Relatório

O arquivo [`relatorio-pontos-fora-da-regra.md`](./relatorio-pontos-fora-da-regra.md) registra uma análise de requisitos e os pontos que precisam de confirmação ou ajuste no protótipo.
