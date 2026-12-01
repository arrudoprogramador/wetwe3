// Dados do protótipo, compartilhados pelas páginas via script clássico.
const dados = {
  "meta": {
    "fonte": "ccbb.com.br (unidade São Paulo)",
    "lidoEm": "2026-11-25",
    "convencoes": {
      "diaSemana": "0=domingo ... 6=sábado (igual a Date.getDay())",
      "datas": "ISO AAAA-MM-DD",
      "horas": "HH:MM",
      "null": "informação não divulgada no site: não inventar"
    },
    "observacoes": [
      "Festival: o site anuncia 21 filmes, a página traz 23 sinopses e a grade usa 22 títulos (Eu, Você, Nós não tem sessão).",
      "Performance Eu Sou um Monstro: a página diz 23, 24 e 25/01 como sexta a domingo, mas em 2027 o dia 23 é sábado.",
      "Retirada de ingressos gratuitos do cinema: festival diz 9h do dia; normas gerais dizem 1h antes."
    ]
  },
  "cotas": [
    {
      "id": "padrao",
      "nome": "Cota Geral (Padrão)",
      "descricao": "Acesso geral com documento / CPF do titular",
      "exigeCpf": true,
      "exclusivaRecepcao": false,
      "limiteVisitante": 4
    },
    {
      "id": "menor",
      "nome": "Cota Menor",
      "descricao": "Menores de 12 anos acompanhados por responsável legal; não coleta nome e exige CPF do responsável",
      "exigeCpf": true,
      "exclusivaRecepcao": false,
      "limiteVisitante": 4
    },
    {
      "id": "estrangeiro",
      "nome": "Cota Estrangeiro",
      "descricao": "Visitantes internacionais sem exigência de CPF",
      "exigeCpf": false,
      "exclusivaRecepcao": false,
      "limiteVisitante": 4
    },
    {
      "id": "fila",
      "nome": "Cota Fila (Expresso Portaria)",
      "descricao": "Uso exclusivo da Recepção: emissão expressa presencial para controle de fluxo sem coleta de CPF",
      "exigeCpf": false,
      "exclusivaRecepcao": true,
      "limiteRecepcao": 10
    }
  ],
  "unidades": [
    {
      "id": "sp",
      "cidade": "São Paulo",
      "estado": "SP",
      "nome": "CCBB São Paulo",
      "endereco": "Rua Álvares Penteado, 112 - Centro Histórico (esquina com a Rua da Quitanda)",
      "telefone": "(11) 4297-0600",
      "telefoneAssentosEspeciais": "(11) 4297-0699",
      "telefoneEducativo": "(11) 4297-0645",
      "abre": 9,
      "fecha": 20,
      "diasFechados": [
        2
      ],
      "observacaoHorario": "Teatro, cinema, sessões extras, montagem de exposição ou suspensão de atividades podem alterar o funcionamento sem aviso prévio.",
      "comoChegar": {
        "metro": "Estação São Bento (Linha Azul), cerca de 220 m a pé",
        "vanGratuita": "Sai do estacionamento conveniado (Rua da Consolação, 228), todos os dias exceto terças, a partir das 12h; na volta, para na estação República",
        "estacionamento": "Conveniado: R$ 14 por 6h, com ticket validado na bilheteria"
      },
      "alimentacao": "Café Girondino, no térreo, dentro do prédio",
      "acessibilidade": [
        "Selo de acessibilidade arquitetônica (jun/2022)",
        "Piso tátil e braile",
        "Plataforma elevatória no teatro",
        "Intérpretes de Libras e audiodescrição nas exposições",
        "Entrada acessível pela porta lateral, à esquerda da principal"
      ],
      "sobre": "Prédio Histórico e Espaço Anexo. Inaugurado como centro cultural em 21/04/2001, com 4.183 m².",
      "site": "https://ccbb.com.br/sao-paulo"
    },
    {
      "id": "bh",
      "cidade": "Belo Horizonte",
      "estado": "MG",
      "nome": "CCBB Belo Horizonte",
      "endereco": "Praça da Liberdade, 450",
      "abre": null,
      "fecha": null,
      "diasFechados": null
    },
    {
      "id": "bsb",
      "cidade": "Brasília",
      "estado": "DF",
      "nome": "CCBB Brasília",
      "endereco": "SCES, Trecho 2",
      "abre": null,
      "fecha": null,
      "diasFechados": null
    },
    {
      "id": "rj",
      "cidade": "Rio de Janeiro",
      "estado": "RJ",
      "nome": "CCBB Rio de Janeiro",
      "endereco": "Rua Primeiro de Março, 66",
      "abre": null,
      "fecha": null,
      "diasFechados": null
    },
    {
      "id": "ssa",
      "cidade": "Salvador",
      "estado": "BA",
      "nome": "CCBB Salvador",
      "endereco": "Av. Sete de Setembro, 1330",
      "abre": null,
      "fecha": null,
      "diasFechados": null
    }
  ],
  "locais": [
    {
      "id": "historico",
      "unidadeId": "sp",
      "nome": "Prédio Histórico"
    },
    {
      "id": "anexo",
      "unidadeId": "sp",
      "nome": "Espaço Anexo"
    },
    {
      "id": "teatro",
      "unidadeId": "sp",
      "nome": "Teatro"
    },
    {
      "id": "cinema",
      "unidadeId": "sp",
      "nome": "Cinema"
    },
    {
      "id": "terreo",
      "unidadeId": "sp",
      "nome": "Térreo"
    },
    {
      "id": "varios",
      "unidadeId": "sp",
      "nome": "Vários espaços"
    }
  ],
  "tiposIngresso": [
    {
      "id": "inteira",
      "nome": "Inteira",
      "preco": 30,
      "retirada": "Teatro: site ou bilheteria. Chegar 20 min antes. Sem troca nem devolução. Não entra após o início."
    },
    {
      "id": "meia",
      "nome": "Meia-entrada",
      "preco": 15,
      "retirada": "Intransferível e exige comprovação. Lista de beneficiários: a confirmar no site do CCBB."
    },
    {
      "id": "gratuito-cinema",
      "nome": "Gratuito (cinema)",
      "preco": 0,
      "retirada": "Festival de Cinema Italiano: retirada a partir das 9h do dia da sessão, na bilheteria e em bb.com.br/cultura. As normas gerais citam 1h antes."
    },
    {
      "id": "gratuito-educativo",
      "nome": "Gratuito (Educativo)",
      "preco": 0,
      "retirada": "Site ou bilheteria, a partir de 1h antes da atividade. Visita agendada exige agendamento prévio."
    },
    {
      "id": "livre",
      "nome": "Acesso livre",
      "preco": 0,
      "retirada": "Sem retirada (acesso livre ao térreo)."
    },
    {
      "id": "a-confirmar",
      "nome": "A confirmar",
      "preco": null,
      "retirada": "Páginas informam apenas 'bilheteria e bb.com.br/cultura'. Preço e gratuidade não informados."
    }
  ],
  "atracoes": [
    {
      "id": "marlene",
      "unidadeId": "sp",
      "localId": "historico",
      "titulo": "Marlene Barros: tecitura do feminino",
      "tipo": "exposicao",
      "inicio": "2026-08-26",
      "fim": "2027-01-25",
      "classificacao": "L",
      "ingressos": [
        "a-confirmar"
      ],
      "funcionamento": "unidade",
      "descricao": "Com curadoria de Betânia Pinheiro, a mostra da artista maranhense reúne 15 obras — entre esculturas, bordados, crochês, instalações e objetos — que utilizam técnicas do ambiente doméstico para refletir sobre o corpo feminino, a memória, o cuidado e a invisibilização histórica do trabalho das mulheres.",
      "imagem": "img/vitrine/marlene-barros-tecitura-do-feminino.jpg",
      "link": "https://ccbb.com.br/sao-paulo/programacao/marlene-barros-tecitura-do-feminino/"
    },
    {
      "id": "fause",
      "unidadeId": "sp",
      "localId": "anexo",
      "titulo": "Residência Fause Haten: Um artista em processo",
      "tipo": "exposicao",
      "inicio": "2026-11-25",
      "fim": "2027-01-25",
      "classificacao": "L",
      "ingressos": [
        "a-confirmar"
      ],
      "funcionamento": "unidade",
      "descricao": "Ocupação transdisciplinar que transforma o Espaço Anexo em laboratório vivo de criação. Reúne três núcleos: a exposição DITO! – Aquilo que não foi (28 obras inéditas com curadoria de Daniel Rangel), a residência aberta de criação cênica Construindo Geni e apresentações da performance autobiográfica Eu Sou um Monstro.",
      "imagem": "img/vitrine/residencia-fause-haten.png",
      "link": "https://ccbb.com.br/sao-paulo/programacao/residencia-fause-haten-um-artista-em-processo/"
    },
    {
      "id": "principio",
      "unidadeId": "sp",
      "localId": "teatro",
      "titulo": "O Princípio do Mundo",
      "tipo": "teatro",
      "inicio": "2026-11-20",
      "fim": "2026-12-20",
      "classificacao": "14",
      "ingressos": [
        "inteira",
        "meia"
      ],
      "funcionamento": "regra",
      "regraHorario": [
        {
          "diaSemana": 5,
          "hora": "19:00"
        },
        {
          "diaSemana": 6,
          "hora": "18:00"
        },
        {
          "diaSemana": 0,
          "hora": "18:00"
        }
      ],
      "horaFeriados": "18:00",
      "descricao": "Protagonizado por Elisa Lucinda (que assina a dramaturgia com a diretora Geovana Pires) ao lado de Gabriel Demarchi, o espetáculo da Companhia da Outra constrói, em versos e música ao vivo com a harpa africana kamale ngoni, uma reflexão poética sobre matriarcado, ancestralidade e cultura de paz.",
      "imagem": "img/vitrine/o-principio-do-mundo.gif",
      "link": "https://ccbb.com.br/sao-paulo/programacao/o-principio-do-mundo/"
    },
    {
      "id": "cinema-it",
      "unidadeId": "sp",
      "localId": "cinema",
      "titulo": "21º Festival de Cinema Italiano no Brasil",
      "tipo": "cinema",
      "inicio": "2026-11-05",
      "fim": "2026-11-30",
      "classificacao": "por filme",
      "ingressos": [
        "gratuito-cinema"
      ],
      "funcionamento": "sessoes",
      "descricao": "Realizado desde 2005 pela Câmara de Comércio Italiana de São Paulo (ITALCAM). Programação com 14 inéditos no Brasil e 7 títulos da retrospectiva Itália em Cena (a página traz 23 filmes; ver observacoes).",
      "imagem": "img/vitrine/festival-cinema-italiano.png",
      "link": "https://ccbb.com.br/sao-paulo/programacao/21o-festival-de-cinema-italiano-no-brasil-2/"
    },
    {
      "id": "ocupacao",
      "unidadeId": "sp",
      "localId": "varios",
      "titulo": "Ocupação Preta CCBB (3ª edição)",
      "tipo": "evento",
      "inicio": "2026-11-09",
      "fim": "2026-12-20",
      "classificacao": "varia",
      "ingressos": [
        "a-confirmar"
      ],
      "funcionamento": "por-atividade",
      "descricao": "Celebrando o Mês da Consciência Negra com base em valores afro-civilizatórios, a 3ª edição da Ocupação Preta CCBB promove encontros de arte, pensamento e cultura negra entre novembro e dezembro, mantendo em cartaz o espetáculo O Princípio do Mundo.",
      "imagem": "img/vitrine/ocupacao-preta-ccbb.gif",
      "link": "https://ccbb.com.br/sao-paulo/programacao/ocupacao-preta-ccbb/"
    },
    {
      "id": "educativo",
      "unidadeId": "sp",
      "localId": "varios",
      "titulo": "CCBB Educativo",
      "tipo": "educativo",
      "inicio": null,
      "fim": null,
      "classificacao": "livre",
      "ingressos": [
        "gratuito-educativo"
      ],
      "funcionamento": "por-atividade",
      "permanente": true,
      "descricao": "O CCBB Educativo – Arte e Cultura convida o público para um contato próximo com a poética dos artistas, a programação em cartaz e a história do edifício. Oferece visitas mediadas (espontâneas, agendadas e em Libras), contações de histórias, mediações de leitura, ações cênico-musicais e oficinas para toda a família (chegar 10 min antes).",
      "imagem": "img/vitrine/ccbb-educativo.jpg",
      "link": "https://ccbb.com.br/sao-paulo/ccbb-educativo"
    }
  ],
  "atividades": [
    {
      "id": "espacos",
      "atracaoId": "marlene",
      "titulo": "Performance Espaços Imaginários (Aretha Sadick)",
      "datas": [
        "2026-09-19",
        "2026-10-03",
        "2026-11-02",
        "2026-11-28",
        "2026-12-12",
        "2027-01-16"
      ],
      "inicioHora": "13:00",
      "fimHora": null,
      "classificacao": "L",
      "ingressoId": "livre",
      "localId": "terreo"
    },
    {
      "id": "atelie",
      "atracaoId": "marlene",
      "titulo": "Prática de ateliê",
      "aPartirDe": "2026-09-04",
      "diasSemana": [
        5,
        6,
        0
      ],
      "faixas": [
        {
          "inicioHora": "12:30",
          "fimHora": "14:00"
        },
        {
          "inicioHora": "18:30",
          "fimHora": "20:00"
        }
      ],
      "classificacao": null,
      "ingressoId": "a-confirmar"
    },
    {
      "id": "geni-visita",
      "atracaoId": "fause",
      "titulo": "Residência aberta Construindo Geni (visitação)",
      "diasSemana": [
        1,
        3,
        4,
        5
      ],
      "inicioHora": "14:30",
      "fimHora": "17:30",
      "classificacao": "L",
      "ingressoId": "a-confirmar"
    },
    {
      "id": "geni-conversa",
      "atracaoId": "fause",
      "titulo": "Apresentações com conversa: Construindo Geni",
      "datas": [
        "2026-11-28",
        "2026-12-05",
        "2026-12-12"
      ],
      "inicioHora": "16:00",
      "fimHora": null,
      "classificacao": "12",
      "ingressoId": "a-confirmar"
    },
    {
      "id": "monstro",
      "atracaoId": "fause",
      "titulo": "Performance Eu Sou um Monstro",
      "datas": [
        "2027-01-23",
        "2027-01-24",
        "2027-01-25"
      ],
      "diaSemanaConfirmado": false,
      "inicioHora": "16:00",
      "fimHora": null,
      "classificacao": "12",
      "ingressoId": "a-confirmar"
    },
    {
      "id": "edu-5",
      "atracaoId": "educativo",
      "titulo": "Visita Educativa Espontânea",
      "capacidade": 15,
      "observacao": "Sem agendamento",
      "ingressoId": "gratuito-educativo"
    },
    {
      "id": "edu-6",
      "atracaoId": "educativo",
      "titulo": "Visita Educativa Agendada",
      "capacidade": 45,
      "observacao": "Somente com agendamento prévio",
      "ingressoId": "gratuito-educativo"
    },
    {
      "id": "edu-7",
      "atracaoId": "educativo",
      "titulo": "Visita Educativa Bilíngue (Libras-Português)",
      "capacidade": 15,
      "observacao": "Mediação em Libras",
      "ingressoId": "gratuito-educativo"
    },
    {
      "id": "edu-8",
      "atracaoId": "educativo",
      "titulo": "Conto um Conto (Tardes Brincantes)",
      "capacidade": 20,
      "observacao": "Fins de semana",
      "ingressoId": "gratuito-educativo"
    },
    {
      "id": "edu-9",
      "atracaoId": "educativo",
      "titulo": "Que Livro é Esse? (Tardes Brincantes)",
      "capacidade": 20,
      "observacao": "Fins de semana",
      "ingressoId": "gratuito-educativo"
    },
    {
      "id": "edu-10",
      "atracaoId": "educativo",
      "titulo": "Primeiro Brincar (Tardes Brincantes)",
      "capacidade": 10,
      "observacao": "Fins de semana",
      "ingressoId": "gratuito-educativo"
    },
    {
      "id": "edu-11",
      "atracaoId": "educativo",
      "titulo": "Oficininha (Tardes Brincantes)",
      "capacidade": 10,
      "observacao": "Fins de semana",
      "ingressoId": "gratuito-educativo"
    },
    {
      "id": "edu-12",
      "atracaoId": "educativo",
      "titulo": "FaBrincando (Tardes Brincantes)",
      "capacidade": 10,
      "observacao": "Fins de semana",
      "ingressoId": "gratuito-educativo"
    }
  ],
  "filmes": [
    {
      "id": "noi",
      "titulo": "Eu, Você, Nós",
      "tituloOriginal": "Noi, un po' meglio",
      "ano": 2026,
      "genero": "Comédia/Drama/Romance",
      "classificacao": "16",
      "duracaoMin": 107,
      "direcao": "Daniele Luchetti",
      "categoria": "inedito",
      "semSessao": true
    },
    {
      "id": "fiesta",
      "titulo": "Onde é a Festa?",
      "tituloOriginal": "Dov'è la fiesta?",
      "ano": 2026,
      "genero": "Comédia/Romance",
      "classificacao": "14",
      "duracaoMin": 102,
      "direcao": "Niccolò Gentili",
      "categoria": "inedito",
      "tituloAlternativo": "Onde Está a Fiesta?"
    },
    {
      "id": "licao",
      "titulo": "A Lição",
      "tituloOriginal": "La lezione",
      "ano": 2025,
      "genero": "Thriller/Drama",
      "classificacao": "16",
      "duracaoMin": 107,
      "direcao": "Stefano Mordini",
      "categoria": "inedito"
    },
    {
      "id": "vidaassim",
      "titulo": "A Vida é Assim",
      "tituloOriginal": "La vita va così",
      "ano": 2025,
      "genero": "Comédia/Drama",
      "classificacao": "14",
      "duracaoMin": 118,
      "direcao": "Riccardo Milani",
      "categoria": "inedito"
    },
    {
      "id": "coisas",
      "titulo": "As Coisas Não Ditas",
      "tituloOriginal": "Le cose non dette",
      "ano": 2025,
      "genero": "Drama",
      "classificacao": "18",
      "duracaoMin": 115,
      "direcao": "Gabriele Muccino",
      "categoria": "inedito"
    },
    {
      "id": "baracoa",
      "titulo": "Baracoa",
      "tituloOriginal": "Baracoa",
      "ano": 2025,
      "genero": "Drama",
      "classificacao": "18",
      "duracaoMin": 107,
      "direcao": "Luis Ernesto Doñas",
      "categoria": "inedito"
    },
    {
      "id": "breve",
      "titulo": "Breve História de Amor",
      "tituloOriginal": "Breve storia d'amore",
      "ano": 2025,
      "genero": "Comédia/Drama",
      "classificacao": "16",
      "duracaoMin": 98,
      "direcao": "Ludovica Rampoldi",
      "categoria": "inedito"
    },
    {
      "id": "elena",
      "titulo": "Elena do Gueto",
      "tituloOriginal": "Elena del Ghetto",
      "ano": 2025,
      "genero": "Drama/Histórico",
      "classificacao": "16",
      "duracaoMin": 98,
      "direcao": "Stefano Casertano",
      "categoria": "inedito"
    },
    {
      "id": "idda",
      "titulo": "Idda",
      "tituloOriginal": "Idda",
      "ano": 2026,
      "genero": "Drama",
      "classificacao": "16",
      "duracaoMin": 89,
      "direcao": "Irene Dionisio",
      "categoria": "inedito"
    },
    {
      "id": "festarev",
      "titulo": "Na Festa da Revolução: O Poeta e a Espiã",
      "tituloOriginal": "Alla festa della rivoluzione",
      "ano": 2025,
      "genero": "Drama",
      "classificacao": "16",
      "duracaoMin": 98,
      "direcao": "Arnaldo Catinari",
      "categoria": "inedito"
    },
    {
      "id": "filho",
      "titulo": "O Filho Desejado",
      "tituloOriginal": "I figli della scimmia",
      "ano": 2026,
      "genero": "Drama",
      "classificacao": "14",
      "duracaoMin": 110,
      "direcao": "Tommaso Landucci",
      "categoria": "inedito"
    },
    {
      "id": "som",
      "titulo": "O Som das Coisas Novas",
      "tituloOriginal": "Il rumore delle cose nuove",
      "ano": 2026,
      "genero": "Drama",
      "classificacao": "16",
      "duracaoMin": 113,
      "direcao": "Paolo Genovese",
      "categoria": "inedito"
    },
    {
      "id": "deus",
      "titulo": "Que Deus Perdoe a Todos",
      "tituloOriginal": "Che Dio perdona a tutti",
      "ano": 2026,
      "genero": "Comédia",
      "classificacao": "14",
      "duracaoMin": 113,
      "direcao": "Pierfrancesco Diliberto (Pif)",
      "categoria": "inedito"
    },
    {
      "id": "travessura",
      "titulo": "Travessura",
      "tituloOriginal": "Scherzetto",
      "ano": 2026,
      "genero": "Drama",
      "classificacao": "14",
      "duracaoMin": 116,
      "direcao": "Mario Martone",
      "categoria": "inedito"
    },
    {
      "id": "pausa",
      "titulo": "Vamos dar um Tempo",
      "tituloOriginal": "Prendiamoci una pausa",
      "ano": 2026,
      "genero": "Comédia",
      "classificacao": "16",
      "duracaoMin": 102,
      "direcao": "Christian Marazziti",
      "categoria": "inedito"
    },
    {
      "id": "gentegrande",
      "titulo": "Vamos Trabalhar Como Gente Grande",
      "tituloOriginal": "Lavoreremo da grandi",
      "ano": 2026,
      "genero": "Comédia",
      "classificacao": "14",
      "duracaoMin": 92,
      "direcao": "Antonio Albanese",
      "categoria": "inedito"
    },
    {
      "id": "dolce",
      "titulo": "A Doce Vida",
      "tituloOriginal": "La dolce vita",
      "ano": 1960,
      "genero": "Drama",
      "classificacao": "16",
      "duracaoMin": 174,
      "direcao": "Federico Fellini",
      "categoria": "retrospectiva"
    },
    {
      "id": "provinciana",
      "titulo": "A Provinciana",
      "tituloOriginal": "La provinciale",
      "ano": 1953,
      "genero": "Drama",
      "classificacao": "16",
      "duracaoMin": 113,
      "direcao": "Mario Soldati",
      "categoria": "retrospectiva"
    },
    {
      "id": "arroz",
      "titulo": "Arroz Amargo",
      "tituloOriginal": "Riso amaro",
      "ano": 1949,
      "genero": "Drama/Crime",
      "classificacao": "16",
      "duracaoMin": 108,
      "direcao": "Giuseppe De Santis",
      "categoria": "retrospectiva"
    },
    {
      "id": "boasvidas",
      "titulo": "Os Boas-Vidas",
      "tituloOriginal": "I vitelloni",
      "ano": 1953,
      "genero": "Drama/Comédia",
      "classificacao": "16",
      "duracaoMin": 119,
      "direcao": "Federico Fellini",
      "categoria": "retrospectiva"
    },
    {
      "id": "noivos",
      "titulo": "Os Noivos",
      "tituloOriginal": "I promessi sposi",
      "ano": 1941,
      "genero": "Drama histórico",
      "classificacao": "L",
      "duracaoMin": 115,
      "direcao": "Mario Camerini",
      "categoria": "retrospectiva"
    },
    {
      "id": "stromboli",
      "titulo": "Stromboli",
      "tituloOriginal": "Stromboli, terra di Dio",
      "ano": 1950,
      "genero": "Drama",
      "classificacao": "16",
      "duracaoMin": 107,
      "direcao": "Roberto Rossellini",
      "categoria": "retrospectiva"
    },
    {
      "id": "viagem",
      "titulo": "Viagem à Itália",
      "tituloOriginal": "Viaggio in Italia",
      "ano": 1954,
      "genero": "Drama",
      "classificacao": "16",
      "duracaoMin": 85,
      "direcao": "Roberto Rossellini",
      "categoria": "retrospectiva"
    }
  ],
  "sessoes": [
    {
      "id": "s01",
      "atracaoId": "cinema-it",
      "filmeId": "elena",
      "data": "2026-11-05",
      "hora": "15:00"
    },
    {
      "id": "s02",
      "atracaoId": "cinema-it",
      "filmeId": "vidaassim",
      "data": "2026-11-05",
      "hora": "17:30"
    },
    {
      "id": "s03",
      "atracaoId": "cinema-it",
      "filmeId": "viagem",
      "data": "2026-11-06",
      "hora": "16:00"
    },
    {
      "id": "s04",
      "atracaoId": "cinema-it",
      "filmeId": "breve",
      "data": "2026-11-06",
      "hora": "18:00"
    },
    {
      "id": "s05",
      "atracaoId": "cinema-it",
      "filmeId": "gentegrande",
      "data": "2026-11-07",
      "hora": "15:00"
    },
    {
      "id": "s06",
      "atracaoId": "cinema-it",
      "filmeId": "dolce",
      "data": "2026-11-07",
      "hora": "17:00"
    },
    {
      "id": "s07",
      "atracaoId": "cinema-it",
      "filmeId": "arroz",
      "data": "2026-11-08",
      "hora": "15:00"
    },
    {
      "id": "s08",
      "atracaoId": "cinema-it",
      "filmeId": "licao",
      "data": "2026-11-08",
      "hora": "17:00"
    },
    {
      "id": "s09",
      "atracaoId": "cinema-it",
      "filmeId": "provinciana",
      "data": "2026-11-09",
      "hora": "15:30"
    },
    {
      "id": "s10",
      "atracaoId": "cinema-it",
      "filmeId": "baracoa",
      "data": "2026-11-09",
      "hora": "18:00"
    },
    {
      "id": "s11",
      "atracaoId": "cinema-it",
      "filmeId": "festarev",
      "data": "2026-11-11",
      "hora": "16:00"
    },
    {
      "id": "s12",
      "atracaoId": "cinema-it",
      "filmeId": "stromboli",
      "data": "2026-11-11",
      "hora": "18:00"
    },
    {
      "id": "s13",
      "atracaoId": "cinema-it",
      "filmeId": "coisas",
      "data": "2026-11-12",
      "hora": "15:30"
    },
    {
      "id": "s14",
      "atracaoId": "cinema-it",
      "filmeId": "travessura",
      "data": "2026-11-12",
      "hora": "18:00"
    },
    {
      "id": "s15",
      "atracaoId": "cinema-it",
      "filmeId": "idda",
      "data": "2026-11-13",
      "hora": "15:30"
    },
    {
      "id": "s16",
      "atracaoId": "cinema-it",
      "filmeId": "boasvidas",
      "data": "2026-11-13",
      "hora": "17:30"
    },
    {
      "id": "s17",
      "atracaoId": "cinema-it",
      "filmeId": "som",
      "data": "2026-11-14",
      "hora": "15:00"
    },
    {
      "id": "s18",
      "atracaoId": "cinema-it",
      "filmeId": "filho",
      "data": "2026-11-14",
      "hora": "17:30"
    },
    {
      "id": "s19",
      "atracaoId": "cinema-it",
      "filmeId": "deus",
      "data": "2026-11-15",
      "hora": "14:30"
    },
    {
      "id": "s20",
      "atracaoId": "cinema-it",
      "filmeId": "noivos",
      "data": "2026-11-15",
      "hora": "17:00"
    },
    {
      "id": "s21",
      "atracaoId": "cinema-it",
      "filmeId": "pausa",
      "data": "2026-11-16",
      "hora": "16:00"
    },
    {
      "id": "s22",
      "atracaoId": "cinema-it",
      "filmeId": "travessura",
      "data": "2026-11-16",
      "hora": "18:00"
    },
    {
      "id": "s23",
      "atracaoId": "cinema-it",
      "filmeId": "idda",
      "data": "2026-11-18",
      "hora": "15:30"
    },
    {
      "id": "s24",
      "atracaoId": "cinema-it",
      "filmeId": "coisas",
      "data": "2026-11-18",
      "hora": "17:30"
    },
    {
      "id": "s25",
      "atracaoId": "cinema-it",
      "filmeId": "baracoa",
      "data": "2026-11-19",
      "hora": "15:00"
    },
    {
      "id": "s26",
      "atracaoId": "cinema-it",
      "filmeId": "viagem",
      "data": "2026-11-19",
      "hora": "18:00"
    },
    {
      "id": "s27",
      "atracaoId": "cinema-it",
      "filmeId": "arroz",
      "data": "2026-11-20",
      "hora": "15:00"
    },
    {
      "id": "s28",
      "atracaoId": "cinema-it",
      "filmeId": "provinciana",
      "data": "2026-11-20",
      "hora": "18:00"
    },
    {
      "id": "s29",
      "atracaoId": "cinema-it",
      "filmeId": "fiesta",
      "data": "2026-11-21",
      "hora": "13:00"
    },
    {
      "id": "s30",
      "atracaoId": "cinema-it",
      "filmeId": "vidaassim",
      "data": "2026-11-21",
      "hora": "15:00"
    },
    {
      "id": "s31",
      "atracaoId": "cinema-it",
      "filmeId": "licao",
      "data": "2026-11-21",
      "hora": "17:30"
    },
    {
      "id": "s32",
      "atracaoId": "cinema-it",
      "filmeId": "festarev",
      "data": "2026-11-22",
      "hora": "14:00"
    },
    {
      "id": "s33",
      "atracaoId": "cinema-it",
      "filmeId": "breve",
      "data": "2026-11-22",
      "hora": "16:30"
    },
    {
      "id": "s34",
      "atracaoId": "cinema-it",
      "filmeId": "som",
      "data": "2026-11-23",
      "hora": "15:00"
    },
    {
      "id": "s35",
      "atracaoId": "cinema-it",
      "filmeId": "elena",
      "data": "2026-11-23",
      "hora": "18:00"
    },
    {
      "id": "s36",
      "atracaoId": "cinema-it",
      "filmeId": "pausa",
      "data": "2026-11-25",
      "hora": "14:30"
    },
    {
      "id": "s37",
      "atracaoId": "cinema-it",
      "filmeId": "dolce",
      "data": "2026-11-25",
      "hora": "17:00"
    },
    {
      "id": "s38",
      "atracaoId": "cinema-it",
      "filmeId": "travessura",
      "data": "2026-11-26",
      "hora": "15:30"
    },
    {
      "id": "s39",
      "atracaoId": "cinema-it",
      "filmeId": "stromboli",
      "data": "2026-11-26",
      "hora": "18:00"
    },
    {
      "id": "s40",
      "atracaoId": "cinema-it",
      "filmeId": "filho",
      "data": "2026-11-27",
      "hora": "15:00"
    },
    {
      "id": "s41",
      "atracaoId": "cinema-it",
      "filmeId": "gentegrande",
      "data": "2026-11-27",
      "hora": "18:00"
    },
    {
      "id": "s42",
      "atracaoId": "cinema-it",
      "filmeId": "fiesta",
      "data": "2026-11-28",
      "hora": "13:00"
    },
    {
      "id": "s43",
      "atracaoId": "cinema-it",
      "filmeId": "coisas",
      "data": "2026-11-28",
      "hora": "15:00"
    },
    {
      "id": "s44",
      "atracaoId": "cinema-it",
      "filmeId": "noivos",
      "data": "2026-11-28",
      "hora": "17:30"
    },
    {
      "id": "s45",
      "atracaoId": "cinema-it",
      "filmeId": "idda",
      "data": "2026-11-29",
      "hora": "14:30"
    },
    {
      "id": "s46",
      "atracaoId": "cinema-it",
      "filmeId": "deus",
      "data": "2026-11-29",
      "hora": "16:30"
    },
    {
      "id": "s47",
      "atracaoId": "cinema-it",
      "filmeId": "boasvidas",
      "data": "2026-11-30",
      "hora": "15:30"
    },
    {
      "id": "s48",
      "atracaoId": "cinema-it",
      "filmeId": "som",
      "data": "2026-11-30",
      "hora": "18:00"
    }
  ],
  "regras": [
    {
      "id": "r01",
      "categoria": "ingresso",
      "texto": "Todo visitante acima de 3 anos precisa de ingresso para entrar no prédio."
    },
    {
      "id": "r02",
      "categoria": "exposicao",
      "texto": "Não é permitido tocar em obras ou vitrines."
    },
    {
      "id": "r03",
      "categoria": "guarda-volumes",
      "texto": "Mochila, sacola e mala não entram nas salas de exposição. Evitar bolsas maiores que 50 x 60 x 10 cm."
    },
    {
      "id": "r04",
      "categoria": "teatro",
      "texto": "Ingresso no site ou na bilheteria. Chegar 20 min antes. Não entra após o início. Sem troca nem devolução."
    },
    {
      "id": "r05",
      "categoria": "meia-entrada",
      "texto": "Intransferível e exige comprovação (teatro e cinema)."
    },
    {
      "id": "r06",
      "categoria": "criancas",
      "texto": "Até 3 anos não pagam no teatro e no cinema, desde que fiquem na mesma poltrona do responsável."
    },
    {
      "id": "r07",
      "categoria": "assentos-especiais",
      "texto": "Cadeirante, mobilidade reduzida, obesidade e deficiência visual: assentos bloqueados, compra somente por telefone (11) 4297-0699."
    },
    {
      "id": "r08",
      "categoria": "cinema-gratuito",
      "texto": "Retirada na bilheteria presencial. Regra do festival: a partir das 9h do dia da sessão. Regra geral das normas: 1h antes."
    },
    {
      "id": "r09",
      "categoria": "educativo",
      "texto": "Chegar 10 min antes. Algumas sessões têm mediação em Libras."
    },
    {
      "id": "r10",
      "categoria": "carrinho-de-bebe",
      "texto": "A equipe guarda o carrinho em dias cheios."
    }
  ],
  "administradores": [
    {
      "id": "adm-01",
      "nome": "Coordenação CCBB",
      "usuario": "admin",
      "senha": "ccbb2026",
      "cargo": "Administrador Geral",
      "nivel": "total",
      "permissoes": ["consultar", "emitir_balcao", "lote_educativo", "cancelar_bilhete", "fechamento_diario"]
    }
  ],
  "bilhetes": [
    {
      "id": "BIL-1001",
      "localizador": "CCBB-840001",
      "atracaoId": "marlene",
      "dataVisita": "2026-11-30",
      "cota": "padrao",
      "titular": "Ana Clara Souza",
      "tipoIngresso": "Gratuito",
      "preco": 0,
      "horarioEmissao": "09:15"
    },
    {
      "id": "BIL-1002",
      "localizador": "CCBB-840002",
      "atracaoId": "principio",
      "dataVisita": "2026-11-30",
      "cota": "padrao",
      "titular": "Bruno Henrique Oliveira",
      "tipoIngresso": "Inteira",
      "preco": 30,
      "horarioEmissao": "10:30"
    },
    {
      "id": "BIL-1003",
      "localizador": "CCBB-840003",
      "atracaoId": "fause",
      "dataVisita": "2026-11-30",
      "cota": "menor",
      "titular": "Cota Menor",
      "tipoIngresso": "Gratuito",
      "preco": 0,
      "horarioEmissao": "11:20"
    },
    {
      "id": "BIL-1004",
      "localizador": "CCBB-840004",
      "atracaoId": "cinema-it",
      "dataVisita": "2026-11-30",
      "cota": "estrangeiro",
      "titular": "Sofia Rossi",
      "tipoIngresso": "Gratuito",
      "preco": 0,
      "horarioEmissao": "14:05"
    },
    {
      "id": "BIL-1005",
      "localizador": "CCBB-840005",
      "atracaoId": "ocupacao",
      "dataVisita": "2026-11-30",
      "cota": "fila",
      "titular": "Visitante Cota Fila",
      "tipoIngresso": "Gratuito",
      "preco": 0,
      "horarioEmissao": "15:40"
    }
  ]
};
