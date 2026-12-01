(function () {
  'use strict';

  const LOCALE_KEY = 'ccbb-language';
  const LOCALES = ['pt-BR', 'en', 'es'];
  const LOCALE_CODES = { 'pt-BR': 'PT-BR', en: 'EN', es: 'ES' };
  const LABELS = {
    'pt-BR': 'Idioma do site: Português (Brasil). Alterar idioma.',
    en: 'Site language: English. Change language.',
    es: 'Idioma del sitio: Español. Cambiar idioma.'
  };

  const PHRASES = {
    'Pular para o conteúdo principal': ['Skip to main content', 'Saltar al contenido principal'],
    'Navegação principal': ['Main navigation', 'Navegación principal'],
    'Navegação rápida': ['Quick navigation', 'Navegación rápida'],
    'Abrir menu de navegação': ['Open navigation menu', 'Abrir menú de navegación'],
    'Fechar menu de navegação': ['Close navigation menu', 'Cerrar menú de navegación'],
    'Animação histórica de 1808 até a fachada e a rotunda real do Museu do Banco do Brasil em São Paulo': [
      'Historical animation from 1808 to the façade and rotunda of the Banco do Brasil Museum in São Paulo',
      'Animación histórica desde 1808 hasta la fachada y la rotonda del Museo del Banco do Brasil en São Paulo'
    ],
    'Emblema do Banco do Brasil': ['Banco do Brasil emblem', 'Emblema del Banco do Brasil'],
    'Buscar por título ou descrição (ex: Marlene Barros, Teatro, Cinema)...': [
      'Search by title or description (e.g. Marlene Barros, Theater, Cinema)...',
      'Busca por título o descripción (p. ej., Marlene Barros, Teatro, Cine)...'
    ],
    'Ex.: Ana Clara, CCBB-840001 ou Marlene Barros': [
      'E.g. Ana Clara, CCBB-840001, or Marlene Barros',
      'P. ej., Ana Clara, CCBB-840001 o Marlene Barros'
    ],
    'Ex: Maria Aparecida Silva': ['E.g. Maria Aparecida Silva', 'P. ej., Maria Aparecida Silva'],
    'seu.email@exemplo.com': ['your.email@example.com', 'tu.correo@ejemplo.com'],
    'Idioma do site: Português (Brasil). Alterar idioma.': [LABELS.en, LABELS.es],
    'Escolha o idioma': ['Choose a language', 'Elige un idioma'],
    'Selecionar idioma do site': ['Select site language', 'Seleccionar idioma del sitio'],
    'CCBB São Paulo — Início': ['CCBB São Paulo — Home', 'CCBB São Paulo — Inicio'],
    'CCBB São Paulo — Centro Cultural Banco do Brasil': ['CCBB São Paulo — Banco do Brasil Cultural Center', 'CCBB São Paulo — Centro Cultural Banco do Brasil'],
    'Ingressos — CCBB São Paulo | Centro Histórico': ['Tickets — CCBB São Paulo | Historic Center', 'Entradas — CCBB São Paulo | Centro Histórico'],
    'Recepção — CCBB São Paulo | Centro Histórico': ['Reception — CCBB São Paulo | Historic Center', 'Recepción — CCBB São Paulo | Centro Histórico'],
    'Voltar ao site — portal principal': ['Back to the main site', 'Volver al sitio principal'],
    'CCBB São Paulo Bilheteria Oficial — Voltar para a página inicial': [
      'CCBB São Paulo Official Ticket Office — Back to home',
      'Taquilla oficial CCBB São Paulo — Volver al inicio'
    ],
    'CCBB São Paulo Atendimento e Recepção — Voltar para a página inicial': [
      'CCBB São Paulo Visitor Services — Back to home',
      'Atención y recepción CCBB São Paulo — Volver al inicio'
    ],
    'Etapas da emissão': ['Ticketing steps', 'Pasos de emisión'],
    'Filtrar programação por categoria': ['Filter the program by category', 'Filtrar la programación por categoría'],
    'Lista de exposições e atrações': ['List of exhibitions and events', 'Lista de exposiciones y actividades'],
    'Fechar detalhes da exposição': ['Close exhibition details', 'Cerrar detalles de la exposición'],
    'Fechar detalhes': ['Close details', 'Cerrar detalles'],
    'Rodapé do CCBB São Paulo': ['CCBB São Paulo footer', 'Pie de página del CCBB São Paulo'],
    'Contribuições de João Pedro Arruda': ['Contributions by João Pedro Arruda', 'Aportes de João Pedro Arruda'],
    'Contribuições de Lucas Pereira': ['Contributions by Lucas Pereira', 'Aportes de Lucas Pereira'],
    'Contribuições de Ryan Bernardes Jardim': ['Contributions by Ryan Bernardes Jardim', 'Aportes de Ryan Bernardes Jardim'],
    'Contribuições de Gustavo Paquiel': ['Contributions by Gustavo Paquiel', 'Aportes de Gustavo Paquiel'],
    'Filtrar atividades por tipo': ['Filter activities by type', 'Filtrar actividades por tipo'],
    'Buscar atividade cultural': ['Search cultural activities', 'Buscar actividades culturales'],
    'Resumo do pedido': ['Visit summary', 'Resumen de la visita'],
    'Indicadores do dia': ['Daily indicators', 'Indicadores del día'],
    'Lista de bilhetes emitidos': ['Issued tickets', 'Entradas emitidas'],
    'Distribuição de bilhetes por cota': ['Tickets by category', 'Entradas por categoría'],
    'Distribuição por cota': ['Admission categories', 'Categorías de acceso'],
    'Distribuição por tipo de ingresso': ['Tickets by type', 'Entradas por tipo'],
    'Por tipo de ingresso:': ['Tickets by type:', 'Entradas por tipo:'],
    'Nenhum ingresso emitido.': ['No tickets issued.', 'No se emitieron entradas.'],
    'Ingresso Inteira': ['Full-price ticket', 'Entrada general'],
    'Meia-Entrada': ['Half-price ticket', 'Media entrada'],
    'Ingresso Gratuito': ['Free ticket', 'Entrada gratuita'],
    'Ingresso Pago (tipo não informado)': ['Paid ticket (type not specified)', 'Entrada de pago (tipo no especificado)'],

    'Exposições': ['Exhibitions', 'Exposiciones'],
    'Como fizemos': ['How we did it', 'Cómo lo hicimos'],
    'Ingressos': ['Tickets', 'Entradas'],
    'Exposições em cartaz': ['Now showing', 'En cartelera'],
    'Adquirir ingressos': ['Get tickets', 'Obtener entradas'],
    'Adquirir ingressos gratuitos': ['Get free tickets', 'Obtener entradas gratuitas'],
    'Painel da Recepção': ['Reception dashboard', 'Panel de recepción'],
    'Centro Cultural Banco do Brasil São Paulo': ['Banco do Brasil Cultural Center, São Paulo', 'Centro Cultural Banco do Brasil São Paulo'],
    'Rua Álvares Penteado, 112, Centro Histórico': ['112 Álvares Penteado Street, Historic Center', 'Rua Álvares Penteado, 112, Centro Histórico'],
    'Centro Cultural Banco do Brasil São Paulo na Rua Álvares Penteado, 112. Da chegada da frota de 1808 ao edifício neoclássico de 1901: cinco andares de exposições, cinema e teatro gratuitos.': [
      'Banco do Brasil Cultural Center in São Paulo, at 112 Álvares Penteado Street. From the arrival of the 1808 fleet to the 1901 neoclassical building: five floors of free exhibitions, cinema, and theater.',
      'Centro Cultural Banco do Brasil en São Paulo, en Rua Álvares Penteado, 112. Desde la llegada de la flota de 1808 hasta el edificio neoclásico de 1901: cinco pisos de exposiciones, cine y teatro gratuitos.'
    ],
    'Aquisição oficial de ingressos e gestão de cotas — CCBB São Paulo (Versão 2.0).': [
      'Official ticket booking and admission category management — CCBB São Paulo (Version 2.0).',
      'Compra oficial de entradas y gestión de categorías — CCBB São Paulo (Versión 2.0).'
    ],
    'Painel da recepção do CCBB São Paulo para consulta de bilhetes emitidos, registro de grupos do Educativo e fechamento diário.': [
      'CCBB São Paulo reception dashboard for issued tickets, Education group registration, and daily reconciliation.',
      'Panel de recepción del CCBB São Paulo para consultar entradas emitidas, registrar grupos educativos y realizar el cierre diario.'
    ],
    'Quarta a segunda, das 9h às 20h (entrada gratuita)': ['Wednesday to Monday, 9 a.m.–8 p.m. (free admission)', 'De miércoles a lunes, de 9:00 a 20:00 (entrada gratuita)'],
    'Museu do': ['Museum of', 'Museo del'],
    'Explorar exposições': ['Explore exhibitions', 'Explorar exposiciones'],
    'Programação Cultural • CCBB São Paulo': ['CCBB São Paulo Cultural Program', 'Programación cultural • CCBB São Paulo'],
    'Exposições &': ['Exhibitions &', 'Exposiciones y'],
    'Mostras': ['Shows', 'Muestras'],
    'Cinco andares de arte contemporânea, residências artísticas, teatro, cinema e ações educativas no coração do Centro Histórico.': [
      'Five floors of contemporary art, artist residencies, theater, cinema, and educational programs in the heart of the Historic Center.',
      'Cinco pisos de arte contemporáneo, residencias artísticas, teatro, cine y actividades educativas en el corazón del Centro Histórico.'
    ],
    'Todas': ['All', 'Todas'],
    'Teatro & Cinema': ['Theater & Cinema', 'Teatro y cine'],
    'Educativo & Eventos': ['Education & Events', 'Educación y eventos'],
    'Visitação aberta ao público': ['Open to the public', 'Abierto al público'],
    'Consulte disponibilidade de horários e retire seu ingresso antecipadamente.': [
      'Check available times and get your ticket in advance.',
      'Consulta los horarios disponibles y retira tu entrada con antelación.'
    ],
    'Retirar ingressos gratuitos': ['Get free tickets', 'Obtener entradas gratuitas'],
    'Detalhes da programação': ['Program details', 'Detalles de la programación'],
    'Fechar': ['Close', 'Cerrar'],
    'Do cliente ao código · Projeto Integrador 2026': ['From client to code · Integrative Project 2026', 'Del cliente al código · Proyecto Integrador 2026'],
    'Como': ['How', 'Cómo'],
    'fizemos': ['we did it', 'lo hicimos'],
    'Este site não começou no computador. Começou numa visita ao CCBB São Paulo, quando o Time Vértice perguntou à equipe de atendimento como era o controle de bilhetes no dia a dia. A resposta virou requisito, o requisito virou tela e a tela virou esta vitrine.': [
      'This site did not begin at a computer. It began with a visit to CCBB São Paulo, where Team Vértice asked the visitor services staff how tickets were managed day to day. Their answer became a requirement, the requirement became a screen, and the screen became this showcase.',
      'Este sitio no empezó frente a una computadora. Empezó con una visita al CCBB São Paulo, cuando el equipo Vértice preguntó al personal de atención cómo se controlaban las entradas en el día a día. La respuesta se convirtió en requisito, el requisito en pantalla y la pantalla en esta muestra.'
    ],
    'O cliente': ['The client', 'El cliente'],
    'O cliente é o': ['The client is', 'El cliente es el'],
    ', uma instituição real, não uma persona fictícia. O museu mantém exposições temporárias (cerca de três meses cada), cinema no primeiro andar, teatro no segundo e atividades educativas como visitas mediadas e “Tardes Brincantes”. O fluxo diário fica entre 1.000 e 1.500 visitantes.': [
      ', a real institution, not a fictional persona. The museum hosts temporary exhibitions (about three months each), cinema on the first floor, theater on the second, and educational activities such as guided visits and “Playful Afternoons.” Daily attendance ranges from 1,000 to 1,500 visitors.',
      ', una institución real, no una persona ficticia. El museo ofrece exposiciones temporales (de unos tres meses cada una), cine en el primer piso, teatro en el segundo y actividades educativas como visitas guiadas y “Tardes Brincantes”. Recibe entre 1.000 y 1.500 visitantes al día.'
    ],
    'O problema': ['The problem', 'El problema'],
    'Os bilhetes eram contados um a um no fim do dia, enquanto funcionários dos andares usavam contadores manuais. A equipe calculava a diferença entre bilhetes retirados e a contagem dos andares e enviava o relatório por e-mail. Isso custava tempo, gerava retrabalho e piorava em feriados e fins de semana.': [
      'Tickets were counted one by one at the end of each day, while floor staff used manual counters. The team compared tickets issued with the floor counts and emailed a report. This took time, created rework, and became harder on holidays and weekends.',
      'Al final del día se contaban las entradas una por una, mientras el personal de los pisos usaba contadores manuales. El equipo comparaba las entradas entregadas con los conteos de cada piso y enviaba un informe por correo electrónico. Esto llevaba tiempo, generaba trabajo repetido y empeoraba en festivos y fines de semana.'
    ],
    'A entrevista': ['The interview', 'La entrevista'],
    'Conversa': ['Conversation held', 'Conversación'],
    'presencial em 03/10/2026': ['in person on October 3, 2026', 'presencial el 3 de octubre de 2026'],
    'com a recepcionista': ['with the receptionist', 'con la recepcionista'],
    ', conduzida por': [', conducted by', ', conducida por'],
    '. O roteiro perguntou sobre o fluxo de visitantes, as cotas de acesso, o trabalho manual do fechamento e o que a equipe queria ver mais rápido.': [
      '. The interview covered visitor flow, access categories, the manual end-of-day process, and what information the team wanted to see sooner.',
      '. La entrevista abordó el flujo de visitantes, las categorías de acceso, el cierre manual del día y la información que el equipo quería consultar más rápido.'
    ],
    'Frases que mudaram o projeto': ['What changed the project', 'Frases que cambiaron el proyecto'],
    '“Seria muito útil ter um botão para remover um bilhete específico quando nos enganamos na quantidade.”': [
      '“A button to remove a specific ticket when we enter the wrong quantity would be very useful.”',
      '“Sería muy útil tener un botón para quitar una entrada específica si nos equivocamos con la cantidad.”'
    ],
    'Recepção · RF01': ['Reception · FR01', 'Recepción · RF01'],
    '“Uma melhoria seria o horário atualizar sozinho.”': ['“It would be an improvement if the schedule updated automatically.”', '“Una mejora sería que el horario se actualizara automáticamente.”'],
    'Recepção · RF03': ['Reception · FR03', 'Recepción · RF03'],
    'Ler os bilhetes “um a um” é a tarefa manual que mais toma tempo.': ['Reading tickets “one by one” is the most time-consuming manual task.', 'Leer las entradas “una por una” es la tarea manual que más tiempo lleva.'],
    'Recepção · RF02 e RF05': ['Reception · FR02 and FR05', 'Recepción · RF02 y RF05'],
    'Do requisito à tela': ['From requirement to screen', 'Del requisito a la pantalla'],
    'Cada requisito que saiu da entrevista tem um lugar no site. Clique para ver a tela que o atende.': [
      'Every requirement from the interview has a place on the site. Select a link to see the screen that addresses it.',
      'Cada requisito de la entrevista tiene un lugar en el sitio. Selecciona un enlace para ver la pantalla correspondiente.'
    ],
    'Requisitos funcionais e as telas do site que os atendem': ['Functional requirements and the screens that address them', 'Requisitos funcionales y las pantallas que los atienden'],
    'Requisito': ['Requirement', 'Requisito'],
    'O que o visitante ou a recepção faz': ['What visitors or reception staff do', 'Qué hacen los visitantes o el personal de recepción'],
    'Onde ver': ['Where to find it', 'Dónde verlo'],
    'Remove um bilhete específico sem refazer a reserva.': ['Remove a specific ticket without restarting the reservation.', 'Quita una entrada específica sin rehacer la reserva.'],
    'Bilheteria · etapa 3': ['Ticket office · step 3', 'Taquilla · paso 3'],
    'Consulta os bilhetes emitidos em lotes de 20 por página.': ['Browse issued tickets in pages of 20.', 'Consulta las entradas emitidas en páginas de 20.'],
    'Recepção · Bilhetes Emitidos': ['Reception · Issued Tickets', 'Recepción · Entradas emitidas'],
    'Escolhe dia e horário sem recarregar a página.': ['Choose a date and time without reloading the page.', 'Elige la fecha y la hora sin recargar la página.'],
    'Bilheteria · etapa 2': ['Ticket office · step 2', 'Taquilla · paso 2'],
    'Registra uma lista de participantes do Educativo de uma vez.': ['Register a list of Education program participants at once.', 'Registra de una vez una lista de participantes del programa educativo.'],
    'Recepção · Grupos do Educativo': ['Reception · Education Groups', 'Recepción · Grupos educativos'],
    'Compara bilhetes retirados com a contagem dos andares.': ['Compare tickets issued with the floor counts.', 'Compara las entradas entregadas con los conteos de los pisos.'],
    'Recepção · Fechamento do Dia': ['Reception · Daily Reconciliation', 'Recepción · Cierre diario'],
    'Filtra os bilhetes por cota (Menor, Estrangeiro, Fila).': ['Filter tickets by category (Child, International, Express Queue).', 'Filtra las entradas por categoría (Menor, Extranjero, Fila).'],
    'Recepção · filtro por cota': ['Reception · category filter', 'Recepción · filtro por categoría'],
    'Busca atividades e bilhetes por texto.': ['Search activities and tickets by text.', 'Busca actividades y entradas por texto.'],
    'Bilheteria · busca': ['Ticket office · search', 'Taquilla · búsqueda'],
    'Quem fez o quê': ['Who did what', 'Quién hizo qué'],
    'As frentes de trabalho do Time Vértice, do levantamento de requisitos ao site publicado.': [
      'Team Vértice’s work, from gathering requirements to publishing the site.',
      'El trabajo del equipo Vértice, desde el relevamiento de requisitos hasta la publicación del sitio.'
    ],
    'Navbar do site': ['Site navigation bar', 'Barra de navegación'],
    'Hero do site': ['Homepage hero', 'Portada del sitio'],
    'Vídeo de animação': ['Animated video', 'Video de animación'],
    'Logo na guia': ['Browser tab icon', 'Icono de la pestaña'],
    'Card de exposições': ['Exhibition card', 'Tarjeta de exposiciones'],
    'com Lucas': ['with Lucas', 'con Lucas'],
    'Tela de login': ['Login screen', 'Pantalla de inicio de sesión'],
    'com Gustavo': ['with Gustavo', 'con Gustavo'],
    'Footer do site': ['Site footer', 'Pie de página'],
    'Seção “Como fizemos”': ['“How we did it” section', 'Sección “Cómo lo hicimos”'],
    'com Ryan': ['with Ryan', 'con Ryan'],
    'com João': ['with João', 'con João'],
    'Levantamento de requisitos': ['Requirements gathering', 'Relevamiento de requisitos'],
    'Transcrição da entrevista': ['Interview transcription', 'Transcripción de la entrevista'],
    'Seção de ingressos': ['Ticketing section', 'Sección de entradas'],
    'Pesquisa de dados para o array': ['Researching data for the dataset', 'Investigación de datos para el conjunto'],
    'Trabalho coletivo': ['Team effort', 'Trabajo colectivo'],
    'Entrevista com a recepção e documentação do projeto, realizadas por': ['Interview with reception staff and project documentation, completed by', 'Entrevista con el personal de recepción y documentación del proyecto, realizadas por'],
    'todos os integrantes': ['all team members', 'todos los integrantes'],
    'Boletim Cultural': ['Cultural newsletter', 'Boletín cultural'],
    'Receba novas exposições e abertura de ingressos': ['Get updates on exhibitions and ticket releases', 'Recibe novedades sobre exposiciones y disponibilidad de entradas'],
    'Enviamos um resumo quinzenal com estreias, sessões comentadas de cinema e oficinas gratuitas do CCBB Educativo.': [
      'We send a twice-monthly update with new exhibitions, cinema screenings with discussions, and free CCBB Education workshops.',
      'Enviamos un resumen quincenal con estrenos, funciones de cine con charla y talleres gratuitos de CCBB Educativo.'
    ],
    'Seu e-mail para receber a programação': ['Your email for program updates', 'Tu correo electrónico para recibir la programación'],
    'Inscrever-se': ['Subscribe', 'Suscribirse'],
    'Programação': ['Program', 'Programación'],
    'Em cartaz agora': ['Now on view', 'En cartelera'],
    'Exposições e mostras': ['Exhibitions and shows', 'Exposiciones y muestras'],
    'Visita': ['Visit', 'Visita'],
    'Quarta a segunda, 9h às 20h': ['Wednesday to Monday, 9 a.m.–8 p.m.', 'De miércoles a lunes, de 9:00 a 20:00'],
    'Unidades': ['Locations', 'Unidades'],
    'Rio de Janeiro': ['Rio de Janeiro', 'Río de Janeiro'],
    'Brasília': ['Brasília', 'Brasilia'],
    'Belo Horizonte': ['Belo Horizonte', 'Belo Horizonte'],
    'Salvador': ['Salvador', 'Salvador'],
    'Explorar': ['Explore', 'Explorar'],
    'Início': ['Home', 'Inicio'],
    'Recepção': ['Reception', 'Recepción'],
    'Retirar ingressos': ['Get tickets', 'Obtener entradas'],
    'Entrada gratuita • Centro Cultural Banco do Brasil': ['Free admission • Banco do Brasil Cultural Center', 'Entrada gratuita • Centro Cultural Banco do Brasil'],

    'Bilheteria Oficial': ['Official Ticket Office', 'Taquilla oficial'],
    'Voltar ao site': ['Back to site', 'Volver al sitio'],
    'Rua Álvares Penteado, 112 · Centro Histórico': ['112 Álvares Penteado Street · Historic Center', 'Rua Álvares Penteado, 112 · Centro Histórico'],
    'Aquisição de Ingressos': ['Ticket Booking', 'Compra de entradas'],
    'Selecione a atividade, escolha a data e o horário, defina a cota de acesso e emita seu voucher com QR Code.': [
      'Choose an activity, date, and time, select an admission category, and get your QR-code voucher.',
      'Elige una actividad, fecha y horario, selecciona una categoría de acceso y emite tu comprobante con código QR.'
    ],
    'Atividade': ['Activity', 'Actividad'],
    'Data e Horário': ['Date and Time', 'Fecha y horario'],
    'Cotas e Bilhetes': ['Categories and Tickets', 'Categorías y entradas'],
    'Identificação': ['Identification', 'Identificación'],
    'Voucher Emitido': ['Voucher Issued', 'Comprobante emitido'],
    'Selecione a exposição ou evento': ['Choose an exhibition or event', 'Selecciona una exposición o evento'],
    'Pesquise ou filtre as atividades em cartaz no CCBB São Paulo.': ['Search or filter current activities at CCBB São Paulo.', 'Busca o filtra las actividades actuales del CCBB São Paulo.'],
    'Teatro': ['Theater', 'Teatro'],
    'Cinema': ['Cinema', 'Cine'],
    'Educativo': ['Education', 'Educativo'],
    'Escolha o dia e o horário': ['Choose a date and time', 'Elige la fecha y el horario'],
    'O museu abre de quarta a segunda, das 9h às 20h (fechado às terças-feiras).': ['The museum is open Wednesday to Monday, 9 a.m.–8 p.m. (closed Tuesdays).', 'El museo abre de miércoles a lunes, de 9:00 a 20:00 (cerrado los martes).'],
    'Dia da visita:': ['Visit date:', 'Fecha de visita:'],
    'Horário da sessão / entrada:': ['Session / entry time:', 'Horario de la sesión / entrada:'],
    'Cotas e Seleção de Bilhetes': ['Admission Categories and Ticket Selection', 'Categorías de acceso y selección de entradas'],
    'Adicione bilhetes à bandeja. Você pode remover um bilhete específico a qualquer momento sem perder os demais.': [
      'Add tickets to your tray. You can remove a specific ticket at any time without losing the others.',
      'Añade entradas a la lista. Puedes quitar una entrada específica en cualquier momento sin perder las demás.'
    ],
    'Selecione a cota de acesso do visitante:': ['Select the visitor’s admission category:', 'Selecciona la categoría de acceso del visitante:'],
    'Cota Geral': ['General Admission', 'Acceso general'],
    'Cota Menor': ['Child Admission', 'Acceso para menores'],
    'Cota Estrangeiro': ['International Visitor', 'Visitante extranjero'],
    'Cota Geral (Padrão)': ['General Admission (Standard)', 'Acceso general (estándar)'],
    'Cota Menor (Padrão)': ['Child Admission', 'Acceso para menores'],
    'Cota Estrangeiro (Padrão)': ['International Visitor', 'Visitante extranjero'],
    'Cota Fila': ['Express Queue', 'Fila rápida'],
    'Cota Fila (Expresso)': ['Express Queue', 'Fila rápida'],
    'Cota Fila (Rápido)': ['Express Queue', 'Fila rápida'],
    'Cota Fila (Expresso Portaria)': ['Express Queue (Reception)', 'Fila rápida (recepción)'],
    'Cota Geral (Padrão): acesso geral com documento / CPF do titular.': [
      'General Admission (Standard): general admission with the holder’s ID / CPF.',
      'Acceso general (estándar): acceso general con documento / CPF del titular.'
    ],
    'Limite de autoatendimento: até': ['Self-service limit:', 'Límite de autoservicio:'],
    '4 bilhetes por reserva': ['up to 4 tickets per booking', 'hasta 4 entradas por reserva'],
    'A': ['The', 'La'],
    'e o registro de grupos escolares acima de 4 pessoas são privilégios exclusivos da equipe na Recepção.': [
      'and school groups of more than 4 are handled exclusively by the Reception team.',
      'y el registro de grupos escolares de más de 4 personas son tareas exclusivas del equipo de Recepción.'
    ],
    'Cota Fila (Expresso)': ['Express Queue', 'Fila rápida'],
    'Clique para adicionar bilhetes à bandeja (máx. 4):': ['Add tickets to your tray (max. 4):', 'Añade entradas a la lista (máx. 4):'],
    '+ Adicionar Ingresso Gratuito': ['+ Add Free Ticket', '+ Añadir entrada gratuita'],
    '+ Adicionar Inteira (R$ 30)': ['+ Add Full-Price Ticket (R$ 30)', '+ Añadir entrada general (R$ 30)'],
    '+ Adicionar Meia (R$ 15)': ['+ Add Half-Price Ticket (R$ 15)', '+ Añadir media entrada (R$ 15)'],
    'Bilhetes na Bandeja (': ['Tickets in Your Tray (', 'Entradas en la lista ('],
    'de 4):': ['of 4):', 'de 4):'],
    'Clique em "Remover" para retirar um item específico': ['Select “Remove” to delete a specific item', 'Pulsa «Quitar» para eliminar una entrada específica'],
    'Identificação do Visitante': ['Visitor Information', 'Datos del visitante'],
    'Preencha os dados obrigatórios conforme as regras da cota selecionada.': ['Enter the required information for the selected category.', 'Completa los datos obligatorios según la categoría seleccionada.'],
    'Nome Completo do Titular *': ['Ticket Holder’s Full Name *', 'Nombre completo del titular *'],
    'Nome Completo do Visitante *': ['Visitor’s Full Name *', 'Nombre completo del visitante *'],
    'E-mail para confirmação *': ['Email for confirmation *', 'Correo electrónico de confirmación *'],
    'CPF do Titular (11 dígitos) *': ['Holder’s CPF (11 digits) *', 'CPF del titular (11 dígitos) *'],
    'CPF do responsável (11 dígitos) *': ['Guardian’s CPF (11 digits) *', 'CPF del responsable (11 dígitos) *'],
    'Na cota menor, informe o CPF do responsável legal.': ['For child admission, enter the legal guardian’s CPF.', 'Para el acceso de menores, indica el CPF del responsable legal.'],
    'Necessidades de Acessibilidade:': ['Accessibility needs:', 'Necesidades de accesibilidad:'],
    'Cadeirante / Mobilidade reduzida (entrada acessível pela porta lateral)': ['Wheelchair user / reduced mobility (accessible entrance through the side door)', 'Silla de ruedas / movilidad reducida (entrada accesible por la puerta lateral)'],
    'Mediação educativa em Libras': ['Educational tour in Brazilian Sign Language (Libras)', 'Mediación educativa en Lengua de Señas Brasileña (Libras)'],
    'Reserva confirmada e bilhetes emitidos': ['Booking confirmed and tickets issued', 'Reserva confirmada y entradas emitidas'],
    'CCBB SÃO PAULO': ['CCBB SÃO PAULO', 'CCBB SÃO PAULO'],
    'Data da Visita': ['Visit Date', 'Fecha de visita'],
    'Horário': ['Time', 'Horario'],
    'Espaço': ['Venue', 'Espacio'],
    'Titular': ['Ticket Holder', 'Titular'],
    'Visitante': ['Visitor', 'Visitante'],
    'Bilhetes Emitidos': ['Tickets Issued', 'Entradas emitidas'],
    '1x Bilhete': ['1x Ticket', '1x entrada'],
    'Orientações de Acesso:': ['Entry Instructions:', 'Indicaciones de acceso:'],
    'Apresente este voucher na portaria da': ['Present this voucher at the entrance at', 'Presenta este comprobante en la entrada de'],
    '. Chegue com 15 minutos de antecedência.': ['. Please arrive 15 minutes early.', '. Llega 15 minutos antes.'],
    'Imprimir ou salvar voucher': ['Print or save voucher', 'Imprimir o guardar comprobante'],
    'Nova emissão de bilhetes': ['Start a new booking', 'Nueva emisión de entradas'],
    'Voltar': ['Back', 'Volver'],
    'Continuar': ['Continue', 'Continuar'],
    'Dom': ['Sun', 'Dom'],
    'Seg': ['Mon', 'Lun'],
    'Ter': ['Tue', 'Mar'],
    'Qua': ['Wed', 'Mié'],
    'Qui': ['Thu', 'Jue'],
    'Sex': ['Fri', 'Vie'],
    'Sáb': ['Sat', 'Sáb'],
    'Jan': ['Jan', 'ene'],
    'Fev': ['Feb', 'feb'],
    'Mar': ['Mar', 'mar'],
    'Abr': ['Apr', 'abr'],
    'Mai': ['May', 'may'],
    'Jun': ['Jun', 'jun'],
    'Jul': ['Jul', 'jul'],
    'Ago': ['Aug', 'ago'],
    'Set': ['Sep', 'sep'],
    'Out': ['Oct', 'oct'],
    'Nov': ['Nov', 'nov'],
    'Dez': ['Dec', 'dic'],
    'Resumo da Visita': ['Visit Summary', 'Resumen de la visita'],
    'Atividade:': ['Activity:', 'Actividad:'],
    'Nenhuma selecionada': ['None selected', 'Ninguna seleccionada'],
    'Espaço:': ['Venue:', 'Espacio:'],
    'Data:': ['Date:', 'Fecha:'],
    'A definir': ['To be confirmed', 'Por definir'],
    'Horário:': ['Time:', 'Horario:'],
    'Cota:': ['Category:', 'Categoría:'],
    'Geral': ['General', 'General'],
    'Quantidade:': ['Quantity:', 'Cantidad:'],
    '0 bilhetes': ['0 tickets', '0 entradas'],
    'Total:': ['Total:', 'Total:'],
    'Gratuito': ['Free', 'Gratis'],
    'Informações úteis': ['Useful information', 'Información útil'],
    'Metrô São Bento (Linha 1-Azul), 220 m': ['São Bento subway station (Line 1-Blue), 220 m away', 'Metro São Bento (Línea 1-Azul), a 220 m'],
    'Van gratuita a partir do estacionamento conveniado (Rua da Consolação, 228)': ['Free shuttle from the partner parking lot (228 Rua da Consolação)', 'Van gratuita desde el estacionamiento asociado (Rua da Consolação, 228)'],

    'Atendimento e Recepção': ['Visitor Services and Reception', 'Atención y recepción'],
    'Adm': ['Admin', 'Adm.'],
    'Sair': ['Sign out', 'Salir'],
    'Sair — encerrar sessão administrativa': ['Sign out — end administrator session', 'Salir — cerrar la sesión de administración'],
    'CCBB': ['CCBB', 'CCBB'],
    'São Paulo': ['São Paulo', 'São Paulo'],
    'Cultura e acolhimento': ['Culture and welcome', 'Cultura y acogida'],
    'em cada visita.': ['with every visit.', 'en cada visita.'],
    'Endereço': ['Address', 'Dirección'],
    'Visitação': ['Opening hours', 'Horario de visita'],
    'Área Restrita · Administração': ['Restricted Area · Administration', 'Área restringida · Administración'],
    'Acesso institucional': ['Institutional access', 'Acceso institucional'],
    'Acesso à Recepção': ['Reception Login', 'Acceso a Recepción'],
    'Área exclusiva para administradores autorizados. Use suas credenciais para consultar bilhetes, registrar grupos do Educativo e conferir o fechamento do dia.': [
      'For authorized administrators only. Sign in to view tickets, register Education groups, and reconcile the day’s visitor count.',
      'Área exclusiva para administradores autorizados. Inicia sesión para consultar entradas, registrar grupos educativos y revisar el cierre del día.'
    ],
    'Usuário administrativo': ['Administrator username', 'Usuario administrativo'],
    'Senha de acesso': ['Password', 'Contraseña'],
    'Digite seu usuário': ['Enter your username', 'Escribe tu usuario'],
    'Digite sua senha': ['Enter your password', 'Escribe tu contraseña'],
    'Mostrar senha': ['Show password', 'Mostrar contraseña'],
    'Ocultar senha': ['Hide password', 'Ocultar contraseña'],
    'Entrar na Recepção': ['Sign in to Reception', 'Entrar a Recepción'],
    'Credenciais de demonstração': ['Demo credentials', 'Credenciales de demostración'],
    'Administrador Geral': ['General Administrator', 'Administrador general'],
    'Coordenação CCBB · Administrador Geral': ['CCBB Coordination · General Administrator', 'Coordinación CCBB · Administrador general'],
    'Operação Diária · Centro Histórico': ['Daily Operations · Historic Center', 'Operación diaria · Centro Histórico'],
    'Recepção e Fluxo de Visitantes': ['Reception and Visitor Flow', 'Recepción y flujo de visitantes'],
    'Consulte os bilhetes emitidos no dia, registre grupos escolares do Educativo em lote e confira o fechamento da portaria com a contagem dos andares.': [
      'Review tickets issued today, register Education school groups in batches, and reconcile entrance tickets with floor counts.',
      'Consulta las entradas emitidas hoy, registra grupos escolares educativos en lote y compara las entradas con los conteos de los pisos.'
    ],
    'Áreas da recepção': ['Reception areas', 'Áreas de recepción'],
    'Grupos do Educativo': ['Education Groups', 'Grupos educativos'],
    'Fechamento do Dia': ['Daily Reconciliation', 'Cierre del día'],
    'Visão Geral': ['Overview', 'Vista general'],
    'Bilhetes ativos hoje': ['Active tickets today', 'Entradas activas hoy'],
    'Participantes do Educativo': ['Education participants', 'Participantes de Educación'],
    'Cotas especiais e fila': ['Special categories and express queue', 'Categorías especiales y fila rápida'],
    'Bilhetes Emitidos e Emissão de Balcão': ['Issued Tickets and On-Site Ticketing', 'Entradas emitidas y venta presencial'],
    'Emissão presencial exclusiva da Recepção (incluindo Cota Fila Expressa) e consulta paginada de bilhetes ativos.': [
      'Reception-only on-site ticketing (including Express Queue) and paginated search of active tickets.',
      'Emisión presencial exclusiva de Recepción (incluida la fila rápida) y consulta paginada de entradas activas.'
    ],
    'Alçada: Administrador Geral': ['Access: General Administrator', 'Permisos: Administrador general'],
    'Alçada Total: Emissão de Balcão, Lote Educativo, Fechamento e Cancelamento': [
      'Full access: Front Desk Ticketing, Education Batches, Reconciliation, and Cancellation',
      'Acceso total: emisión en recepción, grupos educativos, cierre y cancelación'
    ],
    'Emissão Expressa de Portaria (Privilégio da Recepção)': ['Express Entrance Ticketing (Reception Only)', 'Emisión rápida en portería (solo Recepción)'],
    'Permite emitir Cota Fila (sem CPF) e atendimento presencial assistido direto na base ativa.': [
      'Issue Express Queue tickets (no CPF required) and assist visitors directly at the front desk.',
      'Permite emitir entradas de fila rápida (sin CPF) y atender visitantes directamente en la recepción.'
    ],
    'Atividade Cultural': ['Cultural Activity', 'Actividad cultural'],
    'Cota de Acesso': ['Admission Category', 'Categoría de acceso'],
    'Cota': ['Category', 'Categoría'],
    'Visitante (opcional)': ['Visitor (optional)', 'Visitante (opcional)'],
    'Qtd. (1–10)': ['Qty. (1–10)', 'Cant. (1–10)'],
    '+ Emitir no Balcão': ['+ Issue at Front Desk', '+ Emitir en recepción'],
    'Buscar visitante, localizador ou atração': ['Search visitor, locator, or event', 'Buscar visitante, localizador o actividad'],
    'Tipo de cota': ['Category type', 'Tipo de categoría'],
    'Todas as cotas': ['All categories', 'Todas las categorías'],
    'Cota Fila (Rápido)': ['Express Queue', 'Fila rápida'],
    'Limpar filtros': ['Clear filters', 'Limpiar filtros'],
    'Desfazer': ['Undo', 'Deshacer'],
    'Localizador': ['Locator', 'Localizador'],
    'Data da visita': ['Visit date', 'Fecha de visita'],
    'Ingresso': ['Ticket', 'Entrada'],
    'Ação': ['Action', 'Acción'],
    'Página anterior': ['Previous page', 'Página anterior'],
    'Próxima página': ['Next page', 'Página siguiente'],
    'Registro em Lote — Educativo': ['Batch Registration — Education', 'Registro en lote — Educación'],
    'Cole a lista de nomes entregue pela equipe do Educativo, com um participante por linha, para emitir todos os bilhetes gratuitos de uma só vez.': [
      'Paste the participant list from the Education team, one person per line, to issue all free tickets at once.',
      'Pega la lista del equipo educativo, con una persona por línea, para emitir todas las entradas gratuitas de una vez.'
    ],
    'Atividade educativa': ['Education activity', 'Actividad educativa'],
    'Lista de participantes (um nome por linha)': ['Participant list (one name per line)', 'Lista de participantes (un nombre por línea)'],
    '0 participantes na lista': ['0 participants in the list', '0 participantes en la lista'],
    'Registrar participantes': ['Register participants', 'Registrar participantes'],
    'Ver na lista de bilhetes': ['View in ticket list', 'Ver en la lista de entradas'],
    'Fechamento Diário': ['Daily Reconciliation', 'Cierre diario'],
    'Compare o total de bilhetes retirados na portaria com a contagem dos andares e copie o resumo pronto para enviar por e-mail à administração.': [
      'Compare tickets issued at the entrance with floor counts, then copy the summary to email to administration.',
      'Compara las entradas entregadas en portería con los conteos de los pisos y copia el resumen para enviarlo por correo a administración.'
    ],
    'Data do fechamento': ['Reconciliation date', 'Fecha de cierre'],
    'Bilhetes para a data': ['Tickets for date', 'Entradas para la fecha'],
    'Contagem nos andares': ['Floor count', 'Conteo de los pisos'],
    'Diferença': ['Difference', 'Diferencia'],
    'Informe a contagem dos andares para conferir o fechamento.': ['Enter the floor count to reconcile the day.', 'Indica el conteo de los pisos para revisar el cierre.'],
    'Copiar resumo para e-mail': ['Copy summary for email', 'Copiar resumen para correo'],
    'Visualizar texto do resumo': ['View summary text', 'Ver texto del resumen'],

    'Exposição': ['Exhibition', 'Exposición'],
    'Evento': ['Event', 'Evento'],
    'Prédio Histórico': ['Historic Building', 'Edificio histórico'],
    'Espaço Anexo': ['Annex Space', 'Espacio Anexo'],
    'Vários espaços': ['Multiple venues', 'Varios espacios'],
    'Teatro CCBB': ['CCBB Theater', 'Teatro CCBB'],
    'Cinema CCBB': ['CCBB Cinema', 'Cine CCBB'],
    'EXPOSIÇÃO': ['EXHIBITION', 'EXPOSICIÓN'],
    'TEATRO': ['THEATER', 'TEATRO'],
    'CINEMA': ['CINEMA', 'CINE'],
    'EVENTO': ['EVENT', 'EVENTO'],
    'EDUCATIVO': ['EDUCATION', 'EDUCATIVO'],
    'Acesso geral com documento / CPF do titular': ['General admission with the holder’s ID / CPF', 'Acceso general con documento / CPF del titular'],
    'Menores de 12 anos acompanhados por responsável legal; não coleta nome e exige CPF do responsável': [
      'Children under 12 must be accompanied by a legal guardian; no child name is collected, but the guardian’s CPF is required',
      'Menores de 12 años acompañados por un responsable legal; no se solicita el nombre del menor y se requiere el CPF del responsable'
    ],
    'Visitantes internacionais sem exigência de CPF': ['International visitors do not need a CPF', 'Los visitantes internacionales no necesitan CPF'],
    'Uso exclusivo da Recepção: emissão expressa presencial para controle de fluxo sem coleta de CPF': [
      'Reception only: express on-site ticketing for visitor flow management; no CPF is collected.',
      'Uso exclusivo de Recepción: emisión presencial rápida para controlar el flujo, sin recopilar CPF.'
    ],
    'Inteira': ['Full-price', 'General'],
    'Meia-entrada': ['Half-price', 'Media entrada'],
    'Gratuito (cinema)': ['Free (cinema)', 'Gratis (cine)'],
    'Gratuito (Educativo)': ['Free (Education)', 'Gratis (Educación)'],
    'Acesso livre': ['Free admission', 'Acceso libre'],
    'A confirmar': ['To be confirmed', 'Por confirmar'],
    'Livre': ['All ages', 'Apto para todo público'],
    'Programação permanente': ['Ongoing program', 'Programación permanente'],
    'Consultar datas': ['Check dates', 'Consultar fechas'],
    'Classificação': ['Age rating', 'Clasificación'],
    'Período': ['Dates', 'Periodo'],
    'Horário do CCBB': ['CCBB opening hours', 'Horario del CCBB'],
    'Quarta a segunda, 9h às 20h': ['Wednesday to Monday, 9 a.m.–8 p.m.', 'De miércoles a lunes, de 9:00 a 20:00'],
    'Ver detalhes': ['View details', 'Ver detalles'],
    'Ver ingressos': ['View tickets', 'Ver entradas'],
    'Em destaque': ['Featured', 'Destacado'],
    'Entrada Gratuita': ['Free Admission', 'Entrada gratuita'],
    'Exposição CCBB São Paulo': ['CCBB São Paulo Exhibition', 'Exposición CCBB São Paulo'],
    'O cancelamento de bilhetes é privilégio exclusivo do Administrador Geral': [
      'Only the General Administrator may cancel tickets',
      'Solo el administrador general puede cancelar entradas'
    ],
    'Somente Adm': ['Admin only', 'Solo administración'],
    'Cancelar': ['Cancel', 'Cancelar'],
    'Nenhum bilhete encontrado com os filtros atuais.': ['No tickets match the current filters.', 'No se encontraron entradas con los filtros actuales.'],
    'Nenhuma atividade encontrada com os filtros atuais.': ['No activities match the current filters.', 'No se encontraron actividades con los filtros actuales.'],
    'Nenhum bilhete adicionado ainda. Clique nos botões acima para incluir até 4 bilhetes.': [
      'No tickets added yet. Use the buttons above to add up to 4 tickets.',
      'Aún no has añadido entradas. Usa los botones de arriba para añadir hasta 4.'
    ],
    'Não há datas e horários divulgados para esta atividade.': ['No dates or times have been announced for this activity.', 'Aún no se han publicado fechas ni horarios para esta actividad.'],
    'Selecione uma data para consultar os horários.': ['Select a date to view available times.', 'Selecciona una fecha para consultar los horarios.'],
    'Remover este bilhete': ['Remove this ticket', 'Quitar esta entrada'],
    'Remover': ['Remove', 'Quitar'],
    'CPF do responsável legal': ['legal guardian’s CPF', 'CPF del responsable legal'],
    'CPF do titular': ['ticket holder’s CPF', 'CPF del titular'],
    'Responsável legal *': ['Legal guardian *', 'Responsable legal *'],
    'Nome do responsável legal': ['Legal guardian’s name', 'Nombre del responsable legal'],
    'Nome do visitante': ['Visitor name', 'Nombre del visitante'],
    'Cota Fila (Expresso Portaria) - Exclusiva Recepção': ['Express Queue (Reception only)', 'Fila rápida (solo Recepción)'],
    'Visita Educativa Mediada': ['Guided Education Visit', 'Visita educativa guiada'],
    'Tardes Brincantes': ['Playful Afternoons', 'Tardes Brincantes'],
    'Visita Bilíngue em Libras': ['Bilingual Visit in Libras', 'Visita bilingüe en Libras'],
    'Visita Educativa Mediada — até': ['Guided Education Visit — up to', 'Visita educativa guiada — hasta'],
    'Digite o nome': ['Enter a name', 'Escribe un nombre'],
    'exposicao': ['Exhibition', 'Exposición'],
    'teatro': ['Theater', 'Teatro'],
    'cinema': ['Cinema', 'Cine'],
    'evento': ['Event', 'Evento'],
    'educativo': ['Education', 'Educativo'],
    'Entrada gratuita': ['Free admission', 'Entrada gratuita'],
    'Programação regular': ['Ongoing program', 'Programación regular'],
    'por filme': ['per film', 'por película'],
    'livre': ['All ages', 'Apto para todo público'],
    'varia': ['Varies', 'Varía'],
    'Com curadoria de Betânia Pinheiro, a mostra da artista maranhense reúne 15 obras — entre esculturas, bordados, crochês, instalações e objetos — que utilizam técnicas do ambiente doméstico para refletir sobre o corpo feminino, a memória, o cuidado e a invisibilização histórica do trabalho das mulheres.': [
      'Curated by Betânia Pinheiro, this exhibition by an artist from Maranhão brings together 15 works—sculptures, embroidery, crochet, installations, and objects—that use domestic techniques to reflect on women’s bodies, memory, care, and the historical invisibility of women’s work.',
      'Con la curaduría de Betânia Pinheiro, esta exposición de la artista maranhense reúne 15 obras —esculturas, bordados, tejidos, instalaciones y objetos— que utilizan técnicas del ámbito doméstico para reflexionar sobre el cuerpo femenino, la memoria, el cuidado y la invisibilización histórica del trabajo de las mujeres.'
    ],
    'Ocupação transdisciplinar que transforma o Espaço Anexo em laboratório vivo de criação. Reúne três núcleos: a exposição DITO! – Aquilo que não foi (28 obras inéditas com curadoria de Daniel Rangel), a residência aberta de criação cênica Construindo Geni e apresentações da performance autobiográfica Eu Sou um Monstro.': [
      'A cross-disciplinary program turns the Annex Space into a living studio. It brings together three strands: the exhibition DITO! – Aquilo que não foi (28 new works curated by Daniel Rangel), the open performing-arts residency Construindo Geni, and performances of the autobiographical work Eu Sou um Monstro.',
      'Una ocupación transdisciplinaria transforma el Espacio Anexo en un laboratorio vivo de creación. Reúne tres ejes: la exposición DITO! – Aquilo que não foi (28 obras inéditas con curaduría de Daniel Rangel), la residencia abierta de creación escénica Construindo Geni y presentaciones de la obra autobiográfica Eu Sou um Monstro.'
    ],
    'Protagonizado por Elisa Lucinda (que assina a dramaturgia com a diretora Geovana Pires) ao lado de Gabriel Demarchi, o espetáculo da Companhia da Outra constrói, em versos e música ao vivo com a harpa africana kamale ngoni, uma reflexão poética sobre matriarcado, ancestralidade e cultura de paz.': [
      'Starring Elisa Lucinda, who co-wrote the play with director Geovana Pires, alongside Gabriel Demarchi, this Companhia da Outra production uses verse and live music on the African kamale ngoni harp to explore matriarchy, ancestry, and a culture of peace.',
      'Protagonizada por Elisa Lucinda, quien firma la dramaturgia junto con la directora Geovana Pires, y Gabriel Demarchi, esta obra de la Companhia da Outra propone, con versos y música en vivo de la lira africana kamale ngoni, una reflexión poética sobre el matriarcado, la ancestralidad y la cultura de paz.'
    ],
    'Realizado desde 2005 pela Câmara de Comércio Italiana de São Paulo (ITALCAM). Programação com 14 inéditos no Brasil e 7 títulos da retrospectiva Itália em Cena (a página traz 23 filmes; ver observacoes).': [
      'Held since 2005 by the Italian Chamber of Commerce of São Paulo (ITALCAM). The program includes 14 Brazilian premieres and 7 titles in the Italia em Cena retrospective (the page lists 23 films; see notes).',
      'Organizado desde 2005 por la Cámara de Comercio Italiana de São Paulo (ITALCAM). La programación incluye 14 estrenos en Brasil y 7 títulos de la retrospectiva Italia em Cena (la página presenta 23 películas; consulta las observaciones).'
    ],
    'Celebrando o Mês da Consciência Negra com base em valores afro-civilizatórios, a 3ª edição da Ocupação Preta CCBB promove encontros de arte, pensamento e cultura negra entre novembro e dezembro, mantendo em cartaz o espetáculo O Princípio do Mundo.': [
      'Celebrating Black Awareness Month through Afro-Brazilian values, the third edition of Ocupação Preta CCBB brings together art, ideas, and Black culture from November to December, alongside the play O Princípio do Mundo.',
      'En celebración del Mes de la Conciencia Negra y a partir de valores afrobrasileños, la tercera edición de Ocupação Preta CCBB reúne arte, pensamiento y cultura negra entre noviembre y diciembre, junto con la obra O Princípio do Mundo.'
    ],
    'O CCBB Educativo – Arte e Cultura convida o público para um contato próximo com a poética dos artistas, a programação em cartaz e a história do edifício. Oferece visitas mediadas (espontâneas, agendadas e em Libras), contações de histórias, mediações de leitura, ações cênico-musicais e oficinas para toda a família (chegar 10 min antes).': [
      'CCBB Education – Art and Culture invites visitors to connect with artists’ work, current programming, and the building’s history. It offers guided visits (drop-in, scheduled, and in Brazilian Sign Language), storytelling, reading sessions, performances, and workshops for all ages (please arrive 10 minutes early).',
      'CCBB Educativo – Arte y Cultura invita al público a acercarse a la poética de los artistas, la programación vigente y la historia del edificio. Ofrece visitas guiadas (espontáneas, programadas y en Libras), narración de cuentos, mediación de lectura, actividades escénico-musicales y talleres para toda la familia (llega 10 minutos antes).'
    ],
    'Informe um e-mail válido para realizar a inscrição.': ['Enter a valid email address to subscribe.', 'Indica un correo electrónico válido para suscribirte.'],
    'Informe um e-mail válido para confirmação da reserva.': ['Enter a valid email address to confirm your booking.', 'Indica un correo electrónico válido para confirmar la reserva.'],
    'Informe o nome completo (mínimo 3 caracteres).': ['Enter your full name (at least 3 characters).', 'Indica tu nombre completo (al menos 3 caracteres).'],
    'Selecione uma exposição ou atividade cultural para avançar.': ['Choose an exhibition or cultural activity to continue.', 'Selecciona una exposición o actividad cultural para continuar.'],
    'Não foi possível concluir a emissão. Tente novamente.': ['Tickets could not be issued. Please try again.', 'No se pudieron emitir las entradas. Inténtalo de nuevo.'],
    'Não foi possível salvar as alterações. A operação não foi concluída.': ['Changes could not be saved. The operation was not completed.', 'No se pudieron guardar los cambios. La operación no se completó.'],
    'Informe o nome completo do responsável legal para emitir a Cota Menor.': ['Enter the legal guardian’s full name to issue a Child Admission ticket.', 'Indica el nombre completo del responsable legal para emitir una entrada para menores.'],
    'Insira pelo menos um nome na lista (um participante por linha).': ['Enter at least one name (one participant per line).', 'Escribe al menos un nombre (un participante por línea).'],
    'Informe a contagem dos andares antes de copiar o resumo.': ['Enter the floor count before copying the summary.', 'Indica el conteo de los pisos antes de copiar el resumen.'],
    'Copie o resumo abaixo (Ctrl+C):': ['Copy the summary below (Ctrl+C):', 'Copia el resumen de abajo (Ctrl+C):'],
    'Resumo copiado. Agora você pode colar diretamente no e-mail.': ['Summary copied. You can now paste it into your email.', 'Resumen copiado. Ahora puedes pegarlo directamente en el correo.'],
    'Fluxo perfeitamente conciliado': ['Visitor counts reconciled', 'Conteos de visitantes conciliados'],
    'Contagem dos andares não informada': ['Floor count not entered', 'No se indicó el conteo de los pisos'],
    'Não informada': ['Not entered', 'No indicada'],
    'Pendente': ['Pending', 'Pendiente'],
    'Não foi possível carregar os bilhetes. Atualize a página ou tente novamente.': ['Tickets could not be loaded. Refresh the page or try again.', 'No se pudieron cargar las entradas. Actualiza la página o inténtalo de nuevo.'],
    'Informe o usuário administrativo e a senha para continuar.': ['Enter the administrator username and password to continue.', 'Indica el usuario y la contraseña de administración para continuar.'],
    'Exibindo 0 de 0 bilhetes · Página 1 de 1': ['Showing 0 of 0 tickets · Page 1 of 1', 'Mostrando 0 de 0 entradas · Página 1 de 1'],
    'FECHAMENTO DIÁRIO — CCBB SÃO PAULO': ['DAILY RECONCILIATION — CCBB SÃO PAULO', 'CIERRE DIARIO — CCBB SÃO PAULO']
  };

  const TRANSLATIONS = { en: {}, es: {} };
  const REVERSE = { 'pt-BR': new Map(), en: new Map(), es: new Map() };
  Object.keys(PHRASES).forEach(function (source) {
    TRANSLATIONS.en[source] = PHRASES[source][0];
    TRANSLATIONS.es[source] = PHRASES[source][1];
    REVERSE.en.set(normalize(source), source);
    REVERSE.es.set(normalize(source), source);
    REVERSE['pt-BR'].set(normalize(source), source);
    REVERSE.en.set(normalize(PHRASES[source][0]), source);
    REVERSE.es.set(normalize(PHRASES[source][1]), source);
  });
  REVERSE.en.set(normalize(LABELS.en), 'Idioma do site: Português (Brasil). Alterar idioma.');
  REVERSE.es.set(normalize(LABELS.es), 'Idioma do site: Português (Brasil). Alterar idioma.');

  function normalize(value) {
    return String(value).replace(/\s+/g, ' ').trim();
  }

  function translatePattern(source, locale) {
    let match = source.match(/^Limite do visitante atingido: até (\d+) bilhetes por reserva\. Para grupos maiores, procure a Recepção\.$/);
    if (match) {
      return locale === 'en'
        ? `Booking limit reached: up to ${match[1]} tickets per booking. Contact Reception for larger groups.`
        : `Se alcanzó el límite: hasta ${match[1]} entradas por reserva. Para grupos más grandes, consulta en Recepción.`;
    }

    match = source.match(/^Exibindo (\d+) atrações em cartaz$/);
    if (match) {
      return locale === 'en'
        ? `Showing ${match[1]} exhibitions on view`
        : locale === 'es' ? `Mostrando ${match[1]} exposiciones en cartel` : source;
    }

    match = source.match(/^Exibindo 1 atração em cartaz$/);
    if (match) return locale === 'en' ? 'Showing 1 exhibition on view' : 'Mostrando 1 exposición en cartel';

    match = source.match(/^Exibindo (\d+)–(\d+) de (\d+) bilhetes · Página (\d+) de (\d+)$/);
    if (match) {
      return locale === 'en'
        ? `Showing ${match[1]}–${match[2]} of ${match[3]} tickets · Page ${match[4]} of ${match[5]}`
        : `Mostrando ${match[1]}–${match[2]} de ${match[3]} entradas · Página ${match[4]} de ${match[5]}`;
    }

    match = source.match(/^(\d+) participante(?:s)? na lista$/);
    if (match) {
      return locale === 'en'
        ? `${match[1]} participant${match[1] === '1' ? '' : 's'} in the list`
        : `${match[1]} participante${match[1] === '1' ? '' : 's'} en la lista`;
    }

    match = source.match(/^(\d+) \/ (\d+) bilhete(?:s)?$/);
    if (match) {
      return locale === 'en'
        ? `${match[1]} / ${match[2]} ticket${match[2] === '1' ? '' : 's'}`
        : `${match[1]} / ${match[2]} entrada${match[2] === '1' ? '' : 's'}`;
    }

    match = source.match(/^Confirmar e Emitir \((\d+) bilhete(?:s)?\)$/);
    if (match) return locale === 'en' ? `Confirm and issue (${match[1]} ticket${match[1] === '1' ? '' : 's'})` : `Confirmar y emitir (${match[1]} entrada${match[1] === '1' ? '' : 's'})`;

    match = source.match(/^Bilhete #(\d+) — (.+)$/);
    if (match) {
      const kind = translateValue(match[2], locale);
      return locale === 'en' ? `Ticket #${match[1]} — ${kind}` : `Entrada #${match[1]} — ${kind}`;
    }

    match = source.match(/^Remover bilhete (\d+)$/);
    if (match) return locale === 'en' ? `Remove ticket ${match[1]}` : `Quitar entrada ${match[1]}`;

    match = source.match(/^Cancelar bilhete (.+) de (.+)$/);
    if (match) return locale === 'en' ? `Cancel ticket ${match[1]} for ${match[2]}` : `Cancelar entrada ${match[1]} de ${match[2]}`;

    match = source.match(/^Contribuições de (.+)$/);
    if (match) return locale === 'en' ? `Contributions by ${match[1]}` : `Aportes de ${match[1]}`;

    match = source.match(/^Classificação: (.+)$/);
    if (match) {
      const classification = translateValue(match[1], locale);
      return locale === 'en' ? `Age rating: ${classification}` : `Clasificación: ${classification}`;
    }

    match = source.match(/^Período: até (.+)$/);
    if (match) return locale === 'en' ? `Dates: through ${match[1]}` : `Periodo: hasta ${match[1]}`;

    match = source.match(/^Local: (.+)$/);
    if (match) return locale === 'en' ? `Location: ${translateValue(match[1], locale)}` : `Lugar: ${translateValue(match[1], locale)}`;

    match = source.match(/^(Cota Geral \(Padrão\)|Cota Menor|Cota Estrangeiro): (.+)\.$/);
    if (match) return `${translateValue(match[1], locale)}: ${translateValue(match[2], locale)}.`;

    match = source.match(/^(.+) • CCBB São Paulo$/);
    if (match) return `${translateValue(match[1], locale)} • CCBB São Paulo`;

    match = source.match(/^(\d+) (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez) (\d{4})(?: — (\d+) (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez) (\d{4}))?$/);
    if (match) {
      const months = locale === 'en'
        ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        : ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
      const start = `${match[1]} ${months[['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'].indexOf(match[2])]} ${match[3]}`;
      if (!match[4]) return start;
      const end = `${match[4]} ${months[['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'].indexOf(match[5])]} ${match[6]}`;
      return `${start} — ${end}`;
    }

    match = source.match(/^(\d+) anos$/);
    if (match) return locale === 'en' ? `${match[1]} years` : `${match[1]} años`;

    match = source.match(/^Cota (Geral|Menor|Estrangeiro|Fila): (\d+)$/);
    if (match) {
      const categories = {
        Geral: ['General Admission', 'Acceso general'],
        Menor: ['Child Admission', 'Acceso para menores'],
        Estrangeiro: ['International Visitor', 'Visitante extranjero'],
        Fila: ['Express Queue', 'Fila rápida']
      };
      return `${categories[match[1]][locale === 'en' ? 0 : 1]}: ${match[2]}`;
    }

    match = source.match(/^(Inteira|Meia-entrada|Gratuito) \((R\$ [\d.,]+)\)$/);
    if (match) {
      const ticketType = {
        Inteira: ['Full-price', 'General'],
        'Meia-entrada': ['Half-price', 'Media entrada'],
        Gratuito: ['Free', 'Gratis']
      }[match[1]];
      return `${ticketType[locale === 'en' ? 0 : 1]} (${match[2]})`;
    }

    match = source.match(/^(\d+) bilhete\(s\) emitido\(s\) no balcão para "(.+)" \((.+)\)\. Total ativo: (\d+)\.$/);
    if (match) {
      return locale === 'en'
        ? `${match[1]} ticket${match[1] === '1' ? '' : 's'} issued at the front desk for "${match[2]}" (${translateValue(match[3], locale)}). Active total: ${match[4]}.`
        : `${match[1]} entrada${match[1] === '1' ? '' : 's'} emitida${match[1] === '1' ? '' : 's'} en recepción para "${match[2]}" (${translateValue(match[3], locale)}). Total activo: ${match[4]}.`;
    }

    match = source.match(/^(\d+) participante\(s\) registrado\(s\) em "(.+)" com o localizador (.+)\. Total atualizado para (\d+) bilhetes\.$/);
    if (match) {
      return locale === 'en'
        ? `${match[1]} participant${match[1] === '1' ? '' : 's'} registered for "${match[2]}" under locator ${match[3]}. Updated total: ${match[4]} tickets.`
        : `${match[1]} participante${match[1] === '1' ? '' : 's'} registrado${match[1] === '1' ? '' : 's'} en "${match[2]}" con el localizador ${match[3]}. Total actualizado: ${match[4]} entradas.`;
    }

    match = source.match(/^(\d+) visitante\(s\) com bilhete ainda circulando ou saída pendente$/);
    if (match) {
      return locale === 'en'
        ? `${match[1]} visitor${match[1] === '1' ? '' : 's'} may still be inside or have an exit pending`
        : `${match[1]} visitante${match[1] === '1' ? '' : 's'} aún podría estar dentro o tener una salida pendiente`;
    }

    match = source.match(/^Alerta: (\d+) pessoa\(s\) contadas nos andares a mais que bilhetes emitidos$/);
    if (match) {
      return locale === 'en'
        ? `Alert: ${match[1]} more people were counted on the floors than tickets were issued`
        : `Alerta: se contaron ${match[1]} persona${match[1] === '1' ? '' : 's'} más en los pisos que entradas emitidas`;
    }

    match = source.match(/^Bilhete de (.+) \((.+)\) cancelado\.$/);
    if (match) return locale === 'en' ? `Ticket for ${match[1]} (${match[2]}) canceled.` : `Entrada de ${match[1]} (${match[2]}) cancelada.`;

    match = source.match(/^Inscrição confirmada para (.+)\.$/);
    if (match) return locale === 'en' ? `Subscription confirmed for ${match[1]}.` : `Suscripción confirmada para ${match[1]}.`;

    match = source.match(/^Data: (.+) às (.+)$/);
    if (match) return locale === 'en' ? `Date: ${match[1]} at ${match[2]}` : `Fecha: ${match[1]} a las ${match[2]}`;

    match = source.match(/^Bilhetes emitidos: (\d+)$/);
    if (match) return locale === 'en' ? `Tickets issued: ${match[1]}` : `Entradas emitidas: ${match[1]}`;

    match = source.match(/^• Cota (Geral|Menor|Estrangeiro|Fila): (\d+)$/);
    if (match) {
      const categories = {
        Geral: ['General Admission', 'Acceso general'],
        Menor: ['Child Admission', 'Acceso para menores'],
        Estrangeiro: ['International Visitor', 'Visitante extranjero'],
        Fila: ['Express Queue', 'Fila rápida']
      };
      return `• ${categories[match[1]][locale === 'en' ? 0 : 1]}: ${match[2]}`;
    }

    match = source.match(/^• (Ingresso Inteira|Meia-Entrada|Ingresso Gratuito|Gratuito \(Educativo\)|Ingresso Pago \(tipo não informado\)): (\d+)$/);
    if (match) return `• ${translateValue(match[1], locale)}: ${match[2]}`;

    match = source.match(/^Contagem nos andares: (.+)$/);
    if (match) return locale === 'en' ? `Floor count: ${match[1]}` : `Conteo de los pisos: ${match[1]}`;

    match = source.match(/^Diferença: (.+)$/);
    if (match) return locale === 'en' ? `Difference: ${match[1]}` : `Diferencia: ${match[1]}`;

    match = source.match(/^Situação: (.+)$/);
    if (match) return locale === 'en' ? `Status: ${translateValue(match[1], locale)}` : `Estado: ${translateValue(match[1], locale)}`;

    match = source.match(/^Atividade pré-selecionada: (.+)\. Escolha o dia e o horário\.$/);
    if (match) return locale === 'en' ? `Preselected activity: ${match[1]}. Choose a date and time.` : `Actividad preseleccionada: ${match[1]}. Elige la fecha y el horario.`;

    match = source.match(/^Não encontramos a atividade "(.+)"\. Escolha uma opção abaixo\.$/);
    if (match) return locale === 'en' ? `We couldn't find the activity "${match[1]}". Choose an option below.` : `No encontramos la actividad "${match[1]}". Elige una opción abajo.`;

    match = source.match(/^Para (.+), informe o (.+) com 11 dígitos\.$/);
    if (match) return locale === 'en' ? `For ${translateValue(match[1], locale)}, enter the ${match[2]} with 11 digits.` : `Para ${translateValue(match[1], locale)}, indica el ${match[2]} con 11 dígitos.`;

    match = source.match(/^(\d+)x bilhete\(s\) \((.+)\)$/);
    if (match) return locale === 'en' ? `${match[1]} ticket(s) (${match[2]})` : `${match[1]} entrada(s) (${match[2]})`;

    return null;
  }

  function translateValue(value, locale) {
    if (locale === 'pt-BR') return value;
    if (String(value).indexOf('\n') !== -1) {
      return String(value).split(/\r?\n/).map(function (line) {
        return translateValue(line, locale);
      }).join('\n');
    }
    const key = normalize(value);
    const translated = TRANSLATIONS[locale][key];
    if (translated !== undefined) return translated;
    return translatePattern(key, locale) || value;
  }

  const textSources = new WeakMap();
  const attributeSources = new WeakMap();
  const translatableAttributes = ['aria-label', 'title', 'placeholder', 'alt', 'content'];

  function preserveWhitespace(original, translated) {
    const text = String(original);
    const leading = (text.match(/^\s*/) || [''])[0];
    const trailing = (text.match(/\s*$/) || [''])[0];
    if (leading.length + trailing.length >= text.length) return text;
    const content = String(translated).replace(/^\s+|\s+$/g, '');
    return leading + content + trailing;
  }

  function sourceFor(current, stored, oldLocale) {
    if (stored !== undefined) {
      const expected = translateValue(stored, oldLocale);
      if (normalize(current) === normalize(expected)) return stored;
    }
    const matched = REVERSE[oldLocale].get(normalize(current));
    return matched !== undefined ? preserveWhitespace(current, matched) : current;
  }

  function translateTextNode(node, oldLocale, newLocale) {
    const current = node.nodeValue;
    const source = sourceFor(current, textSources.get(node), oldLocale);
    textSources.set(node, source);
    const translated = preserveWhitespace(source, translateValue(source, newLocale));
    if (node.nodeValue !== translated) node.nodeValue = translated;
  }

  function translateAttribute(element, name, oldLocale, newLocale) {
    const current = element.getAttribute(name);
    if (current === null) return;
    let sources = attributeSources.get(element);
    if (!sources) {
      sources = new Map();
      attributeSources.set(element, sources);
    }
    const source = sourceFor(current, sources.get(name), oldLocale);
    sources.set(name, source);
    const translated = preserveWhitespace(source, translateValue(source, newLocale));
    if (current !== translated) element.setAttribute(name, translated);
  }

  function translateSubtree(root, oldLocale, newLocale) {
    if (root.nodeType === Node.TEXT_NODE) {
      const parentTag = root.parentElement && root.parentElement.tagName;
      if (parentTag !== 'SCRIPT' && parentTag !== 'STYLE' && parentTag !== 'TITLE') {
        translateTextNode(root, oldLocale, newLocale);
      }
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentElement && node.parentElement.tagName;
      if (parentTag !== 'SCRIPT' && parentTag !== 'STYLE' && parentTag !== 'TITLE') {
        translateTextNode(node, oldLocale, newLocale);
      }
    }

    const elements = root.nodeType === Node.ELEMENT_NODE
      ? [root].concat(Array.from(root.querySelectorAll('*')))
      : Array.from(root.querySelectorAll('*'));
    elements.forEach(function (element) {
      translatableAttributes.forEach(function (name) {
        if (element.hasAttribute(name)) translateAttribute(element, name, oldLocale, newLocale);
      });
    });
  }

  function updateSwitchers(locale) {
    document.querySelectorAll('[data-language-switcher]').forEach(function (switcher) {
      const current = switcher.querySelector('[data-language-current]');
      if (current) current.textContent = LOCALE_CODES[locale];
      switcher.querySelectorAll('[data-locale]').forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.locale === locale));
      });
      const summary = switcher.querySelector('summary');
      if (summary) summary.setAttribute('aria-label', LABELS[locale]);
    });
  }

  function readLocale() {
    try {
      const stored = sessionStorage.getItem(LOCALE_KEY);
      return LOCALES.indexOf(stored) !== -1 ? stored : 'pt-BR';
    } catch (error) {
      console.warn('Não foi possível ler a preferência de idioma; usando português do Brasil.', error);
      return 'pt-BR';
    }
  }

  let locale = 'pt-BR';

  function setLocale(nextLocale, persist) {
    if (LOCALES.indexOf(nextLocale) === -1) {
      console.warn('Idioma não suportado para o site do CCBB:', nextLocale);
      return false;
    }
    const previousLocale = locale;
    locale = nextLocale;
    document.documentElement.lang = locale;
    document.title = translateValue(document.documentElement.dataset.defaultTitle || document.title, locale);
    translateSubtree(document.documentElement, previousLocale, locale);
    updateSwitchers(locale);

    if (persist !== false) {
      try {
        sessionStorage.setItem(LOCALE_KEY, locale);
      } catch (error) {
        console.warn('Não foi possível guardar a preferência de idioma nesta sessão.', error);
      }
    }

    window.dispatchEvent(new CustomEvent('ccbb:languagechange', { detail: { locale: locale } }));
    return true;
  }

  document.documentElement.dataset.defaultTitle = document.title;
  window.CCBBI18N = {
    getLocale: function () { return locale; },
    translate: translateValue,
    setLocale: setLocale
  };

  document.addEventListener('click', function (event) {
    const option = event.target.closest('[data-locale]');
    if (option) {
      const switcher = option.closest('[data-language-switcher]');
      if (!switcher) return;
      setLocale(option.dataset.locale);
      switcher.open = false;
      const summary = switcher.querySelector('summary');
      if (summary) summary.focus();
      return;
    }
    document.querySelectorAll('[data-language-switcher][open]').forEach(function (switcher) {
      if (!switcher.contains(event.target)) switcher.open = false;
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    const openSwitcher = document.querySelector('[data-language-switcher][open]');
    if (!openSwitcher) return;
    openSwitcher.open = false;
    const summary = openSwitcher.querySelector('summary');
    if (summary) summary.focus();
  });

  const initialLocale = readLocale();
  setLocale(initialLocale, false);

  const nativeAlert = window.alert;
  const nativePrompt = window.prompt;
  window.alert = function (message) {
    return nativeAlert.call(window, translateValue(String(message), locale));
  };
  window.prompt = function (message, defaultValue) {
    const args = [translateValue(String(message), locale)];
    if (arguments.length > 1 && defaultValue !== undefined) {
      args.push(translateValue(String(defaultValue), locale));
    }
    return nativePrompt.apply(window, args);
  };

  const observer = new MutationObserver(function (records) {
    records.forEach(function (record) {
      if (record.type === 'characterData') {
        translateTextNode(record.target, locale, locale);
      } else if (record.type === 'attributes') {
        translateAttribute(record.target, record.attributeName, locale, locale);
      } else {
        record.addedNodes.forEach(function (node) {
          translateSubtree(node, locale, locale);
        });
      }
    });
  });
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: translatableAttributes
  });
})();
