/* Conteúdo do plano. Texto entre **asteriscos** aparece em negrito. */
const BOOK_URL = "https://calendar.app.google/bhbyQ277Nc6ZU9jU8";
const WA_URL = "https://wa.me/5511942880202";
const CHAPA_URL = "https://www.saopaulodevolta.com.br/";
const PIT_URL = "https://www.saopaulofc.net/programa-integridade-tricolor/";

/* ---------- Início ---------- */
const BASES = [
  {t:"Um ponto de partida", d:"O plano foi construído com **informações públicas** e com ideias da minha experiência em operações. Um **diagnóstico inicial**, com os dados internos, é necessário para adequá-lo à realidade do clube."},
  {t:"Respeito ao que já foi construído", d:"Muita gente dedicou anos ao São Paulo, e muito do que o clube tem hoje vem desse trabalho. O plano parte do que **já funciona**, ouve quem conhece a casa e só propõe mudar o que os dados mostrarem que pode melhorar."},
  {t:"Integridade desde o primeiro dia", d:"Tudo aqui precisa caber no **Programa de Integridade Tricolor (PIT)**. A proposta é trabalhar ao lado da Diretoria de ESG, Riscos e Compliance e contar com a orientação dela em contratos, fornecedores e processos."},
  {t:"Operações, e não futebol", d:"A intenção **não é ocupar o cargo de Diretor de Futebol**, nem atuar como especialista em transferências. É desenhar operações e ajudar o Presidente, o Vice-Presidente e a Diretoria na gestão do grupo, para que o futebol e as outras áreas funcionem melhor."}
];
const PILARES = [
  {k:"Pilar 1", t:"Reestruturação financeira", d:"Dívida mais longa e mais barata, orçamento cumprido e contratos de serviço revistos.", o:"Orçamento e metas por núcleo, construídos em conjunto com Finanças, contratos renegociados e um painel que mostra, mês a mês, se o gasto está caindo."},
  {k:"Pilar 2", t:"Reforma administrativa", d:"Profissionais de mercado na diretoria, com metas e avaliação de desempenho.", o:"Processos, rotinas e indicadores claros, para que esses profissionais trabalhem bem desde o primeiro dia."},
  {k:"Pilar 3", t:"Cultura de responsabilidade", d:"Cada decisão considera o impacto no futuro do clube, com prestação de contas, inclusive dos desvios.", o:"Contratos e despesas organizados para a auditoria dos 100 dias, e os dados prontos para os relatórios trimestrais."}
];
const CAMINHO = [
  {t:"Compromisso", d:"O que o programa da nova gestão promete"},
  {t:"Projeto", d:"Com dono, prazo e orçamento"},
  {t:"Indicador", d:"Acompanhado toda semana"},
  {t:"Resultado", d:"Publicado, inclusive o que não deu certo"}
];

/* ---------- Diagnóstico (dados públicos) ---------- */
const DIAG = {
  kpis:[
    {v:"R$ 1,07 bi", l:"de receita operacional em 2025, recorde, com alta de 47% sobre 2024", s:"[1] [2]"},
    {v:"R$ 283,8 mi", l:"vieram da venda de atletas em 2025: 26% da receita (estimativa), dinheiro que não se repete todo ano", s:"[1]"},
    {v:"R$ 1,054 bi", l:"de dívida em setembro de 2026, 23% acima do fim de 2025", s:"[3] [4]"},
    {v:"R$ 179,7 mi", l:"de prejuízo entre janeiro e setembro de 2026, depois do superávit de 2025", s:"[3] [4]"},
    {v:"R$ 366 mi", l:"de salários, encargos e direitos de imagem do futebol em 2025, incluindo a base", s:"[5]"},
    {v:"R$ 118,9 mi", l:"de receita do estádio em 2025, contra R$ 73,5 mi em 2024, puxada pelos shows", s:"[1] [2]"},
    {v:"38.611", l:"sócios-torcedores em 2 de dezembro de 2026. Em janeiro, o ranking do ge trazia 48.281", s:"[6] [7]"},
    {v:"R$ 25 mi", l:"por ano é o valor estimado dos naming rights do estádio, que terminam em dezembro de 2026", s:"[8]"}
  ],
  divida:[{l:"2024", v:968.2, t:"968"},{l:"2025", v:858.2, t:"858"},{l:"Set. 2026", v:1054, t:"1.054", hl:true}],
  resultado:[{l:"2024", v:-287, t:"−287"},{l:"2025", v:56.9, t:"+57"},{l:"Jan. a set. 2026", v:-179.7, t:"−180", hl:true}],
  publico:[{l:"2023", v:43529, t:"43,5"},{l:"2024", v:45590, t:"45,6"},{l:"2025", v:37277, t:"37,3", hl:true}],
  socios:[{l:"Jan. 2026", v:48281, t:"48,3"},{l:"Dez. 2026", v:38611, t:"38,6", hl:true}],
  mixTotal:1073,
  mix:[
    {n:"Venda de atletas", v:283.8, hl:true},
    {n:"Direitos de transmissão", v:245.1},
    {n:"Publicidade e patrocínio", v:121.3},
    {n:"Estádio (jogos e shows)", v:118.9},
    {n:"Sócio-torcedor", v:56.2},
    {n:"Outras receitas", v:247.7, soft:true}
  ],
  ruim:[
    "**Um 2026 mais difícil**: a dívida voltou a passar de R$ 1 bilhão, houve atraso de direitos de imagem, e o programa da nova gestão estima fechar o ano perto de R$ 1,3 bilhão. [3] [4] [14]",
    "**Dependência da venda de atletas**: sem ela, a receita de 2025 teria ficado perto de R$ 790 milhões (estimativa: receita total menos a venda de atletas), para R$ 1,016 bilhão de despesas. Em 2026, 18 jogadores deixaram o elenco profissional só até março, mas, até novembro, apenas três negociações renderam dinheiro (as vendas de Rodriguinho e Ferraresi e o empréstimo de Alan Franco), perto de R$ 40 milhões. É muito abaixo dos R$ 283,8 milhões de 2025 e da meta de R$ 180 milhões do orçamento, e mostra o risco de depender dessa receita. [1] [23] [24] [25]",
    "**Patrocínio de apostas**: uma parte importante da receita de patrocínio vem de casas de apostas, a começar pelo patrocinador principal. Com a medida provisória que proibiu as bets, será preciso buscar novos patrocinadores para cobrir essa perda. [5] [14]",
    "**Menos sócios-torcedores**: o programa caiu de 48,3 mil sócios em janeiro para 38,6 mil em dezembro de 2026, quase 10 mil a menos (estimativa, a partir das duas fontes). [6] [7]",
        "**Público em queda**: a média no estádio caiu de 45,6 mil em 2024 para 37,3 mil em 2025. A de 2026 tende a fechar menor: a parcial de maio era de 26,6 mil pagantes, num ano difícil dentro e fora de campo. [9] [10]"
  ],
  bom:[
    "**A receita tem força**: direitos de transmissão, patrocínio, estádio e sócio-torcedor somaram mais de R$ 540 milhões em 2025 (estimativa, soma das quatro linhas). [1]",
    "**O estádio virou plataforma de eventos**: o contrato com a Live Nation vai até 2031 e prevê obras que reduzem o tempo de desmontagem dos shows. [12] [13]",
    "**Cotia e o futebol feminino entregam**: a base segue formando atletas, e o time feminino foi campeão brasileiro em 2026. Uma ressalva: ainda não se sabe se essas operações se pagam sozinhas, e o P&L de cada núcleo vai mostrar isso. [2] [14]",
    "**Um programa claro**: 42 propostas publicadas, com prazos e compromisso de prestar contas. A chapa elegeu 60 dos 100 conselheiros em disputa. [15]",
    "**Trabalho em andamento**: o Programa de Integridade Tricolor, as 22 lojas SAO e o acordo com a Ticketmaster são bases já montadas, para aproveitar. [11] [17] [18]"
  ],
  aberto:[
    "**Naming rights**: a Mondelez não renovou, e ainda não há substituto anunciado para 2027. [8]",
    "**Ticketmaster**: assume a bilheteria em 1º de janeiro de 2027 e o sócio-torcedor, pela previsão, em 31 de março. [11]",
    "**Clube social**: não há números públicos de receita e despesa. O programa da nova gestão propõe contas próprias e que ele deixe de depender de aportes, o que indica que hoje não se sustenta sozinho. O resultado real só aparece com os dados internos. [15]",
    "**Dados internos**: custos por área, contratos e processos só serão conhecidos na transição e na auditoria."
  ],
  fontes:[
    ["Gazeta Esportiva: balanço de 2025, receitas e despesas","https://www.gazetaesportiva.com/times/sao-paulo/sao-paulo-divulga-balanco-de-2025-com-superavit-veja-detalhes/"],
    ["Itatiaia: vendas da base e estádio impulsionam a arrecadação","https://www.itatiaia.com.br/esportes/futebol/futebol-nacional/futebol-paulista/sao-paulo-fc/vendas-da-base-e-estadio-impulsionam-arrecadacao-bilionaria-do-sao-paulo/"],
    ["Times Brasil: dívida e prejuízo até setembro de 2026","https://timesbrasil.com.br/brasil/com-divida-de-r-1-bilhao-sao-paulo-vai-as-urnas-para-definir-futuro-da-gestao-do-clube"],
    ["Brasil em Folhas: composição da dívida em setembro de 2026","https://brasilemfolhas.com.br/2026/11/divida-do-sao-paulo-ultrapassa-r-1-bilhao-em-setembro/"],
    ["Lance: o programa de governo da nova gestão","https://www.lance.com.br/sao-paulo/marcelo-gouvea-apresenta-plano-de-governo-para-o-sao-paulo-veja-propostas.html"],
    ["Site do Sócio Torcedor: número de sócios, consultado em 2/12/2026","https://sociotorcedor.com.br/"],
    ["Netvasco, com dados do ge: ranking de sócios adimplentes, janeiro de 2026","https://www.netvasco.com.br/n/377998/vasco-e-o-9-clube-brasileiro-com-mais-socios-adimplentes"],
    ["A Tarde: naming rights sem renovação","https://atarde.com.br/esportes/clube-da-serie-a-perde-acordo-de-r-75-milhoes-em-estadio-historico-1405701"],
    ["Band: média de público de 2023 a 2025","https://www.band.com.br/esportes/sao-paulo-ve-queda-brusca-na-media-de-publico-no-morumbi-em-2025-202512091714"],
    ["Netvasco: público pagante dos clubes em 2026, parcial de 22 de maio","https://www.netvasco.com.br/n/385458/vasco-esta-em-14-lugar-no-ranking-de-publico-total-em-2026-em-jogos-como-mandante"],
    ["Lance: o acordo com a Ticketmaster","https://www.lance.com.br/sao-paulo/sao-paulo-e-ticketmaster-assinam-parceria-de-cinco-anos-entenda.html"],
    ["Máquina do Esporte: Live Nation renova até 2031","https://maquinadoesporte.com.br/futebol/sao-paulo-renova-com-live-nation-para-realizacao-de-shows-no-morumbis-ate-2031/"],
    ["BNews: obras da Live Nation e jogos fora do Morumbi","https://www.bnewssaopaulo.com.br/noticias/negocios/morumbis-sem-reforma-obras-da-live-nation-seguem-no-papel.html"],
    ["TMC: as propostas no lançamento da candidatura","https://tmc.com.br/esporte/conheca-as-propostas-de-marcelo-portugal-gouvea-mudanca-severa/"],
    ["Programa da nova gestão: plano de gestão 2027–2029","https://www.saopaulodevolta.com.br/"],
    ["SPNet, com informações do ge: o perfil do executivo de futebol","https://saopaulofc.com.br/noticias/2026/12/o-perfil-do-executivo-buscado-por-marcelo-portugal-gouvea/"],
    ["São Paulo FC: Programa de Integridade Tricolor","https://www.saopaulofc.net/programa-integridade-tricolor/"],
    ["SAO Store: endereços das lojas físicas","https://www.saostore.com.br/institucional/lojasfisicas"],
    ["São Paulo FC: site oficial, consultado em 2/12/2026","https://www.saopaulofc.net/"],
    ["Palmeiras: site oficial, com experiências e tour do centro de treinamento","https://palmeiras.com.br/"],
    ["Manchester City: tour do estádio e da academia de formação","https://www.mancity.com/tours/manchester-city-stadium-and-city-football-academy-tour-details"],
    ["FC Barcelona: tour da Ciutat Esportiva Joan Gamper","https://www.fcbarcelona.com/en/club/news/3895363/fc-barcelona-launches-new-tour-of-ciutat-esportiva-joan-gamper"],
    ["UOL: R$ 19,3 milhões com negociações até setembro, para a meta de R$ 180,3 milhões","https://www.uol.com.br/esporte/futebol/ultimas-noticias/2026/12/05/sao-paulo-fatura-r-19-mi-com-negociacoes-e-fica-longe-da-meta-de-r-180-mi.ghtm"],
    ["ge: vendas de 2026 somam perto de R$ 40 milhões","https://ge.globo.com/futebol/times/sao-paulo/noticia/2026/11/07/sem-propostas-sao-paulo-ainda-precisa-arrecadar-r-140-milhoes-com-vendas.ghtml"],
    ["Instagram: as 18 saídas do elenco até março de 2026","https://www.instagram.com/p/DVl0ERVDflX/"],
    ["Gazeta Esportiva: o lançamento da candidatura e a gestão de 2002 a 2006","https://www.gazetaesportiva.com/times/sao-paulo/marcelo-portugal-gouvea-candidatura-a-presidencia-sao-paulo-missao-da-vida/"]
  ]
};

/* ---------- Jornada do torcedor ---------- */
const PHASES = [
  {n:"Antes do jogo", s:"vínculo e decisão"},
  {n:"Compra", s:"sócio e ingresso"},
  {n:"Deslocamento", s:"até o estádio"},
  {n:"Dia de jogo", s:"no estádio"},
  {n:"Depois do jogo", s:"relacionamento"}
];
const JORNADA = [
  {lane:"O que o torcedor faz", sub:"ações", cells:[
    [{t:"Acompanha notícias, redes e transmissões"},{t:"Decide se vai ao jogo"},{t:"Pensa em virar sócio, ou em cancelar"}],
    [{t:"Compra o ingresso ou faz o check-in de sócio"},{t:"Escolhe o setor e paga"},{t:"Resolve dúvidas com o atendimento"}],
    [{t:"Escolhe como ir: metrô, ônibus, aplicativo, carro ou caravana"},{t:"Confere horário de abertura, portão e trânsito"},{t:"Estaciona ou caminha até o portão"}],
    [{t:"Passa pelo acesso e encontra o assento"},{t:"Come, bebe e compra produtos"},{t:"Assiste ao jogo e volta para casa"}],
    [{t:"Revê os lances e comenta nas redes"},{t:"Compra camisa e produtos licenciados"},{t:"Renova ou cancela o plano de sócio"}]
  ]},
  {lane:"Áreas do clube envolvidas", sub:"quem entrega", kind:"club", cells:[
    [{t:"Comunicação e marketing"},{t:"Conteúdo e relacionamento"}],
    [{t:"Sócio-torcedor e bilheteria"},{t:"Comercial e atendimento"}],
    [{t:"Operação do estádio e segurança"},{t:"Comunicação"},{t:"Relação com a prefeitura, o transporte e a polícia"}],
    [{t:"Operação do estádio: acesso, segurança, limpeza, alimentação e lojas"},{t:"Manutenção do gramado e da estrutura"}],
    [{t:"Lojas e licenciamento"},{t:"CRM e retenção do sócio, com consentimento (LGPD)"}]
  ]},
  {lane:"Sistemas e canais", sub:"o que sustenta a jornada", kind:"sys", cells:[
    [{t:"Redes sociais, site, app e transmissões"}],
    [{t:"Ticketmaster: bilheteria em janeiro e sócio-torcedor previsto para 31 de março de 2027"}],
    [{t:"App, WhatsApp e mapas"},{t:"Estacionamento e parceiros de transporte"}],
    [{t:"Catracas e reconhecimento facial"},{t:"Pontos de venda e meios de pagamento"}],
    [{t:"SAO Store, e-mail e WhatsApp"}]
  ]},
  {sep:"Pontos de atenção: hipóteses para validar com dados do clube"},
  {lane:"Pontos de atenção", sub:"onde a operação pode melhorar", kind:"gap", cells:[
    [{t:"Dados do torcedor espalhados", d:"Redes, loja, bilheteria e sócio-torcedor costumam ter bases separadas. Sem uma visão única do torcedor, o clube não sabe quem está se afastando nem para quem oferecer o plano certo. A base única só funciona com consentimento do torcedor, conforme a LGPD, sem venda de dados a terceiros e sem uso para apostas."},{t:"Prever quem vai cancelar", d:"O risco de cancelamento (churn) deixa sinais: o sócio para de fazer check-in, não abre as mensagens, atrasa o pagamento. Um modelo simples com esses sinais permite agir antes do cancelamento, sempre com dados usados conforme a LGPD."}],
    [{t:"Troca de operadora em 2027", d:"Toda troca de sistema gera atrito: senhas, cobranças, check-in. Tratada como projeto, com teste, comunicação e atendimento reforçado, ela pode virar um relançamento do programa, em vez de uma fonte de cancelamentos."},{t:"Sócio que só pensa no ingresso", d:"Quando o time vai mal, o sócio cancela. Benefícios que não dependem do resultado (experiências, descontos, conteúdo, acesso ao clube) seguram a base na fase ruim."}],
    [{t:"A decisão de não ir", d:"Trânsito, horário tarde e volta difícil pesam tanto quanto o preço. Informação clara na véspera, parceria com transporte e atrações antes do jogo distribuem a chegada e ajudam o torcedor a decidir pelo sim."},{t:"Obras de acesso ao estádio", d:"O programa da nova gestão prevê atuar junto aos órgãos públicos para acelerar as obras do entorno. Operações pode reunir os dados de fluxo que sustentam essa conversa."}],
    [{t:"Tempo de acesso e filas", d:"Medir o tempo do portão ao assento e a espera nos bares e lojas mostra onde investir."},{t:"Gasto por torcedor no estádio", d:"Cada real a mais por pessoa, multiplicado pelo público do ano, vira receita relevante. Cardápio, meios de pagamento e pontos de venda bem posicionados fazem diferença."}],
    [{t:"Cancelamento sem tentativa de retenção", d:"Uma oferta no momento do cancelamento (pausa do plano, mudança de categoria) costuma recuperar parte dos sócios."},{t:"Torcedor de fora de São Paulo", d:"As 22 lojas físicas ficam todas no estado de São Paulo. Quem mora longe precisa de bom atendimento on-line, conteúdo exclusivo e experiências quando o time joga na cidade dele."}]
  ]},
  {sep:"Indicadores que mostram se a jornada melhorou"},
  {lane:"Indicador", sub:"o que medir", kind:"gap", cells:[
    [{t:"Torcedores identificados na base única"},{t:"Sócios em risco de cancelamento"}],
    [{t:"Sócios adimplentes"},{t:"Receita por sócio"},{t:"Reclamações por mil sócios"}],
    [{t:"Torcedores dentro do estádio 30 minutos antes do jogo"},{t:"Ingressos vendidos e não usados"}],
    [{t:"Público médio"},{t:"Tempo de acesso"},{t:"Gasto por torcedor"}],
    [{t:"Cancelamentos por mês"},{t:"Sócios retidos na tentativa de cancelamento"},{t:"Receita das lojas"}]
  ]}
];
const SITE = {
  intro:"O site reúne a história, as notícias e os serviços do clube, e costuma ser o primeiro contato do torcedor, do patrocinador e da imprensa. Consultei o site em dezembro de 2026, e estes são os pontos em que vejo mais espaço para evoluir.",
  itens:[
    {a:"O link do SPFCPlay, no menu principal, não abre", b:"Corrigir ou retirar, e revisar todos os links do site", q:"Dias 0 a 30"},
    {a:"Páginas da base com elenco e comissão \"Em breve\", e fotos que não carregam", b:"Completar o conteúdo e definir um responsável por cada página", q:"Dias 0 a 30"},
    {a:"Anúncios automáticos de terceiros entre as notícias, sem relação com o clube. Esse formato pode até exibir a marca de um rival", b:"Comparar a receita desses anúncios com o espaço que eles tiram dos patrocinadores, dos produtos e das experiências do clube", q:"Dias 0 a 30"},
    {a:"O calendário principal mostra só os jogos do profissional masculino", b:"Um calendário único: masculino, feminino, base, outras modalidades, shows e eventos", q:"Dias 31 a 100"},
    {a:"Não há uma área de experiências, e as modalidades no site são só de futebol", b:"Vitrine com tour, visitas, eventos e as outras modalidades do clube", q:"Dias 101 a 180"},
    {a:"Loja, sócio-torcedor e ingressos em endereços separados", b:"Um caminho só, com o mesmo cadastro, aproveitando a integração com a Ticketmaster", q:"Dias 101 a 180"}
  ],
  ref:"Uma referência, por mais que doa a um são-paulino: o site do Palmeiras possui organização clara e objetiva, reúne várias modalidades de esportes, anúncios de produtos de marca própria em destaque, planos de sócio em destaque em diversas áreas do site e uma área própria de experiências. [20]"
};

/* ---------- O clube como um grupo: núcleos e centro de serviços ---------- */
const NUCLEOS = [
  {n:"Futebol Profissional Masculino", s:"o motor do grupo", p:1, rec:"Direitos de transmissão, premiações, bilheteria dos jogos e venda de atletas do elenco.", cus:"Salários, direitos de imagem, comissão técnica, contratações, viagens e CT.", per:"O futebol se paga com o que se repete todo ano, ou só fecha a conta quando vende um jogador?", mede:"Custo de pessoal sobre receita recorrente; resultado com e sem venda de atletas."},
  {n:"Cotia", s:"a formação de atletas", p:1, rec:"Venda de atletas formados no clube e valor dos jogadores que sobem para o profissional.", cus:"Captação, alojamento, educação, saúde, comissões e estrutura.", per:"Quanto custa formar um atleta que chega ao profissional, e quanto ele devolve ao clube, jogando ou sendo vendido?", mede:"Custo por atleta promovido; minutos da base no time principal; retorno por geração."},
  {n:"Morumbi", s:"estádio, shows e eventos", p:1, rec:"Shows, eventos, camarotes, naming rights, alimentação, tour, estacionamento e o uso pelo futebol.", cus:"Manutenção, gramado, energia, segurança, limpeza e equipes de evento.", per:"Quanto sobra de cada jogo e de cada show, já descontado tudo, inclusive o efeito no gramado e os jogos fora de casa?", mede:"Margem por evento; dias de uso por mês; jogos mandados fora."},
  {n:"Marca, Sócio-Torcedor e Mídia", s:"relacionamento e patrocínio", p:1, rec:"Planos de sócio-torcedor, patrocínios, licenciamento e canais digitais.", cus:"Plataforma, atendimento, conteúdo e entregas aos patrocinadores.", per:"Quanto vale a marca quando alguém responde por ela como um negócio, do sócio ao patrocinador?", mede:"Sócios ativos e cancelamentos; receita por torcedor identificado; renovação de patrocínios."},
  {n:"Futebol Feminino e Demais Modalidades", s:"o núcleo em crescimento", p:2, rec:"Patrocínios próprios, premiações, bilheteria, transmissão e projetos incentivados.", cus:"Elencos, comissões, viagens, estrutura e calendário de competições.", per:"O que falta para o feminino chegar perto da autossuficiência em três anos, como prevê o programa?", mede:"Receita própria por modalidade; público e audiência; parcela do custo coberta por receita própria."},
  {n:"Lojas SAO", s:"22 lojas físicas e a SAO Store on-line", p:2, rec:"Venda de produtos nas lojas físicas e no e-commerce, ou royalties, conforme o modelo de contrato.", cus:"Produto, estoque, logística, pontos de venda, equipe e marketing.", per:"Cada loja e cada canal dá resultado sozinho? O torcedor de fora do estado é bem atendido?", mede:"Margem por loja e por canal; giro de estoque; vendas para fora do estado de São Paulo."},
  {n:"Clube Social", s:"sócios e estrutura", p:3, rec:"Mensalidades, títulos, taxas, locações, restaurantes e escolas esportivas.", cus:"Manutenção, pessoal, energia, água e serviços.", per:"O que falta para o clube social ser superavitário e não depender de aportes, como propõe o programa?", mede:"Resultado próprio; custo por associado; obras entregues no prazo."}
];
const CENTRO = [
  {n:"Finanças", d:"Orçamento, metas e P&L de cada núcleo, construídos com os líderes e com Operações; contabilidade, impostos e pagamentos."},
  {n:"Jurídico", d:"Contratos, contencioso e apoio às negociações."},
  {n:"Infraestrutura", d:"Manutenção, limpeza, segurança, obras e suprimentos (compras e insumos) do estádio, dos CTs e do clube social. Em compras, quem pede não compra e quem compra não aprova: a área pede, Suprimentos cota e compra, a aprovação segue as alçadas e o Compliance confere."},
  {n:"Comunicação", d:"Imprensa, canais oficiais, site e redes de todos os núcleos."},
  {n:"Marketing", d:"Marca, campanhas, patrocínios, sócio-torcedor e CRM, com consentimento do torcedor (LGPD). Define, com os parceiros, como a Ticketmaster, o preço do ingresso e dos planos de sócio."}
];
const CENTRO_OP = [
  {n:"Projetos e metas", d:"Escritório de transformação: os compromissos do programa viram projetos com dono, prazo e indicador, acompanhados com o Presidente."},
  {n:"Processos e contratos", d:"Mapa dos processos críticos, banco de dados de contratos e política de compras, com o Jurídico, Infraestrutura e o Compliance."},
  {n:"Indicadores e P&L gerencial", d:"Painel único de indicadores e P&L de cada núcleo, construídos em conjunto com Finanças."}
];
const A_ENTENDER = [
  {n:"Comercial", d:"Venda de ingressos, espaços, produtos, experiências e eventos internos."},
  {n:"Tecnologia e dados", d:"Sistemas, painel de gestão e base única do torcedor, com consentimento (LGPD)."},
  {n:"Pessoas (RH)", d:"Contratação, folha, desenvolvimento e avaliação."}
];
const CENTRO_NOTA = [
  "**Onde estão RH, TI e Comercial?** Essas funções existem no dia a dia do clube, mas não aparecem como diretorias no site oficial. Onde cada uma fica, e quem responde por ela, é um dos pontos a entender na transição, com o Presidente e as diretorias. O departamento médico fica com a área Esportiva, porque atende os atletas do profissional, de Cotia e do feminino, com autonomia nas decisões clínicas."
];
const PL = [
  {t:"Receitas próprias", d:"O que o núcleo vende para fora: ingresso, show, camisa, mensalidade.", v:100, k:"tot"},
  {t:"Custos diretos", d:"O que só existe por causa dele: equipe, estrutura, fornecedores.", v:-70, k:"neg"},
  {t:"Margem do núcleo", d:"Mostra se a atividade se sustenta sozinha. É por ela que o líder responde.", v:30, k:"tot"},
  {t:"Acertos entre núcleos", d:"O futebol paga ao Morumbi pelo uso em dia de jogo; Cotia recebe pelo atleta que sobe; a loja paga pelo uso da marca.", v:6, k:"pos"},
  {t:"Parte do CSC", d:"A fatia dos serviços compartilhados que o núcleo usa, por um critério claro.", v:-14, k:"neg"},
  {t:"Resultado do núcleo", d:"O número que vai para o Presidente e a Diretoria e permite comparar os núcleos entre si.", v:22, k:"tot"}
];
const REGRAS_GRUPO = [
  "**Independentes na gestão, e não no CNPJ.** Cada núcleo funciona como se fosse uma empresa, com líder, orçamento e P&L. Não é preciso criar empresas novas para começar.",
  "**Cada núcleo com a sua missão.** A de Cotia é formar para o time principal; a do feminino, caminhar para a autossuficiência; a do clube social, atender bem o sócio sem depender de aportes. O P&L mostra quanto custa cada missão, para que investir nela seja uma escolha.",
  "**Acertos simples entre núcleos.** Poucas regras, combinadas no início do ano. Se o rateio virar disputa, o modelo perde o sentido.",
  "**Uma camisa só.** A meta do grupo vem antes da meta do núcleo. O Morumbi não pode ganhar num show o que o time perde no gramado."
];

/* ---------- Custos e eficiência ---------- */
const CUSTOS = {
  intro:"O programa da nova gestão fala em gastar menos e gastar melhor, e deixa o valor do corte para depois da auditoria inicial. Faz sentido: um número definido antes de conhecer os contratos seria um palpite. O papel de operações é preparar a base para essa decisão e, com a meta aprovada, transformá-la em orçamento e metas por núcleo, construídos em conjunto com Finanças, em contratos renegociados e acompanhamento mensal. Estas são as alavancas que eu usaria, nesta ordem.",
  alavancas:[
    {n:"Base de comparação", o:"Definir, com finanças e a auditoria, de onde se parte: a despesa de 2026 por área, separando o que se repete do que foi de uma vez só. Sem essa base aprovada, ninguém consegue dizer se a meta foi atingida.", m:"Base aprovada pelo Presidente", q:"Dias 0 a 30", i:0, f:30},
    {n:"Banco de dados de contratos", o:"Reunir em um banco de dados todos os contratos (fornecedores, serviços, intermediários e atletas), com dono, valor, vencimento, reajuste e multa. Com IA para extrair as cláusulas, alertas automáticos de vencimento e acesso controlado, ele serve à auditoria e mostra onde estão os maiores gastos.", m:"Contratos relevantes com dono e data", q:"Dias 0 a 100", i:0, f:100},
    {n:"Orçamento base zero por núcleo", o:"Cada núcleo do grupo justifica do zero as suas despesas, em vez de repetir o ano anterior com reajuste. Cada orçamento tem um líder que responde por ele, e o orçamento e as metas são construídos em conjunto com Finanças, que valida os números.", m:"Despesa realizada contra a orçada, por núcleo", q:"Dias 15 a 100", i:15, f:100},
    {n:"Compras e renegociação", o:"Curva ABC dos fornecedores: os poucos que concentram a maior parte do gasto são renegociados primeiro. Cotação mínima, verificação do fornecedor pelas regras do PIT e alçadas de aprovação para o restante.", m:"Economia anualizada assinada", q:"Dias 31 a 180", i:31, f:180},
    {n:"Operação do estádio e infraestrutura", o:"Custo apurado de cada jogo e de cada evento. Limpeza, segurança e manutenção do estádio, dos CTs e do clube social negociadas em conjunto. Eficiência no consumo de energia e água.", m:"Custo por jogo e margem por evento", q:"Dias 31 a 180", i:31, f:180},
    {n:"Processos e automação", o:"Eliminar retrabalho e tarefas manuais no financeiro, no atendimento e no administrativo, inclusive com IA aplicada à gestão.", m:"Horas de trabalho manual eliminadas", q:"Dias 60 a 180", i:60, f:180},
    {n:"Acompanhamento e prestação de contas", o:"Painel mensal de despesas por núcleo para o Presidente, o Vice-Presidente e a Diretoria, e os dados prontos para os relatórios trimestrais. O corte só existe se aparecer no realizado.", m:"Corte realizado contra a meta aprovada", q:"Todo mês", i:30, f:180}
  ],
  regras:[
    "**Proteger o que gera receita.** Cortar no estádio ou no sócio-torcedor pode custar mais do que economiza.",
    "**Separar o corte que dura do corte de uma vez só.** Só o primeiro muda a estrutura de custos do clube.",
    "**Respeitar o papel de cada um.** A folha do futebol é o maior gasto, e a decisão sobre ela é da diretoria de futebol, com o financeiro e o Presidente. Operações entra com os números e com as outras áreas.",
    "**Cortar com as pessoas, e não contra elas.** Explicar o porquê de cada mudança reduz a resistência e melhora a execução."
  ],
  prova:"Na Synapse, como COO, reduzi **27% das despesas** de um ano para o outro, com gestão por indicadores e redesenho de processos. O NPS com os key accounts ficou acima de 85."
};

/* ---------- Receitas recorrentes ---------- */
const RECEITAS = {
  intro:"Cortar custos dá fôlego, mas o que tira o clube da dependência da venda de atletas é aumentar as receitas que se repetem todo ano. Estas são as frentes em que a operação faz diferença, com os naming rights no topo da lista.",
  frentes:[
    {n:"Naming rights", tag:"Prioridade imediata", d:"O contrato atual termina em dezembro de 2026, e cada mês sem um novo parceiro é receita que não volta. A proposta é apoiar a negociação com dados de público, exposição e shows, e com um pacote de ativações para a marca, além do nome na fachada.", c:"O acordo atual foi estimado em R$ 25 milhões por ano. A imprensa noticiou que a conversa com a BYD, que não avançou, partia de quase R$ 60 milhões por ano. [8]"},
    {n:"Sócio-torcedor", d:"Usar a entrada da Ticketmaster como um relançamento: planos com benefícios que não dependem do resultado do time, retenção no momento do cancelamento e um plano mais atraente para quem mora longe.", c:"A receita de 2025, de R$ 56,2 milhões, dividida pelos 48 mil sócios de janeiro de 2026, dá perto de R$ 1.160 por sócio ao ano. É uma estimativa simples, que serve para dar a ordem de grandeza."},
    {n:"Estádio e experiências, todos os dias", d:"Um calendário único que concilie futebol, shows e gramado. E experiências que não se limitam ao Morumbi: uma visita guiada a Cotia, por exemplo, para conhecer onde os atletas são formados, com regras que protejam a rotina dos jovens.", c:"Outros clubes já fazem isso: o Palmeiras vende um tour pelo seu centro de treinamento, o Manchester City inclui a academia de formação na visita, e o Barcelona abriu a Ciutat Esportiva ao público. [20] [21] [22]"},
    {n:"Lojas SAO e licenciamento", d:"Produtos e canais para uma torcida nacional: loja on-line forte, parceiros em outros estados, coleções ligadas à história do clube e vendas em shows e eventos.", c:"São 22 lojas físicas, todas no estado de São Paulo, além da SAO Store. O varejo depende de operação bem-feita: estoque, logística e atendimento. [18]"},
    {n:"Patrocínio com entrega medida", d:"Relatórios periódicos de exposição e de ativação para cada patrocinador. Quem vê resultado tem mais motivo para renovar. Com a incerteza sobre as bets, vale diversificar os setores.", c:"Publicidade e patrocínio somaram R$ 121,3 milhões em 2025. [1]"},
    {n:"Base de dados do torcedor", d:"Uma base única que reúna sócio, ingresso, loja e redes, com consentimento do torcedor e dentro das regras da LGPD: sem venda de dados a terceiros e sem uso para apostas. É ela que permite oferecer o produto certo para cada torcedor e medir o resultado.", c:"É também um ativo valioso em qualquer modelo de clube que venha a ser estudado."}
  ],
  evolucao:[
    {n:"Estádio", a:73.5, b:118.9},
    {n:"Sócio-torcedor", a:51.6, b:56.2}
  ],
  shows:"Desde a renovação com a Live Nation, o estádio recebeu 14 shows, e o time mandou oito jogos em outros lugares, segundo levantamento publicado em agosto de 2026. [13] Apurar a margem de cada evento, incluindo o custo de jogar fora, mostra **em quais deles vale a pena insistir**.",
  meta:["O indicador que resume esta frente: **quanto da despesa operacional é coberto por receitas recorrentes**, sem contar a venda de atletas.","Quanto maior, menos o clube precisa vender por necessidade. Ele passa a vender por estratégia, otimizando o investimento na base e o lucro com jogadores formados dentro de casa."],
  simBase:38611, simRec:1160
};

/* ---------- Plano de 180 dias ---------- */
const PLANO = {
  premissa:"O dia 0 é o início da nova gestão, em janeiro de 2027. As fases acompanham o programa da nova gestão, que prevê auditorias nos primeiros 100 dias. Se a transição já tiver adiantado parte do trabalho, as etapas seguintes começam antes. As metas são hipóteses, a validar com os dados internos. Os pontos de partida vêm de fontes públicas, e não do balanço do clube: precisam ser validados com Finanças assim que houver acesso aos dados.",
  missao:"Dar à nova gestão uma operação que funcione no dia a dia, gaste menos e preste contas: transformar os compromissos do programa em processos, números e rotinas, integrando as áreas do clube.",
  resp:[
    {t:"Escritório de transformação", d:"Transformar em projeto, com dono, prazo e indicador, os compromissos do programa que dependem de operações, e acompanhar todos em uma reunião semanal com o Presidente, o Vice-Presidente e os diretores."},
    {t:"Gestão por núcleos", d:"Com a área financeira, organizar o clube como um grupo: cada núcleo com líder, orçamento, metas e P&L próprios, construídos em conjunto com Finanças, e um Centro de Serviços Compartilhados que atende a todos."},
    {t:"Contratos e suprimentos", d:"Montar o banco de dados de contratos que sustenta a auditoria, e implantar a política de compras, cotação e alçadas, de acordo com o PIT."},
    {t:"Estádio, eventos e infraestrutura", d:"Calendário integrado entre futebol e shows, custo e margem por evento, e contratos de limpeza, segurança e manutenção do estádio, dos CTs e do clube social."},
    {t:"Receitas recorrentes", d:"Apoiar as áreas comercial e de marketing com dados e execução, começando pelos naming rights, e seguir com sócio-torcedor, lojas e experiências."},
    {t:"Experiência do torcedor", d:"Acompanhar a operação da bilheteria e do sócio-torcedor com a Ticketmaster, o atendimento e o dia de jogo, com foco em reter sócios."},
    {t:"Comunicação com o torcedor", d:"Com comunicação e marketing, reestruturar o site e organizar os canais, para que o torcedor encontre calendário, ingressos, experiências, lojas e prestação de contas em um só lugar."},
    {t:"Processos, tecnologia e dados", d:"Mapear e redesenhar os processos críticos, integrar sistemas e entregar um painel único de indicadores para a gestão."},
    {t:"Governança e prestação de contas", d:"Trabalhar com a Diretoria de ESG, Riscos e Compliance e preparar os dados de operações para os relatórios mensais e trimestrais, em linguagem clara."}
  ],
  fora:"As decisões técnicas do futebol (elenco, comissão técnica, contratações) ficam com o Diretor Esportivo, e a renegociação da dívida, com a área financeira. A escolha dos demais diretores é do Presidente, conforme o Estatuto. Operações apoia essas frentes com processos, dados e execução, e responde ao Presidente no dia a dia, como as demais diretorias.",
  marcos:[
    {d:0, t:"Ticketmaster assume a bilheteria", s:"1º de janeiro"},
    {d:30, t:"Diagnóstico entregue", s:"dia 30"},
    {d:89, t:"Sócio-torcedor passa à Ticketmaster", s:"previsto para 31 de março"},
    {d:100, t:"Fim das auditorias do programa", s:"dia 100", up:true},
    {d:180, t:"Relatório semestral", s:"dia 180"}
  ],
  pdca:[
    {k:"P", n:"Planejar", en:"Plan", d:"Escolher o problema, medir o ponto de partida e definir a meta."},
    {k:"D", n:"Fazer", en:"Do", d:"Executar em escala pequena, com dono e prazo curto."},
    {k:"C", n:"Checar", en:"Check", d:"Comparar o resultado com a meta, com dados conferidos."},
    {k:"A", n:"Agir", en:"Act", d:"Corrigir o que falhou, padronizar o que funcionou e ampliar."}
  ],
  pesoTxt:"O PDCA está presente em todo o processo, mas o peso de cada etapa muda. Nos primeiros 30 dias, o trabalho se concentra em planejar: estudar, visitar e conversar, sem julgamento antecipado. Até o dia 100, entram as ações e a checagem. Nos 80 dias finais, pesam mais a checagem, as lições aprendidas e os ajustes.",
  /* fases: foco = etapas com mais peso; cols = largura das colunas; x:1 = meta principal, usada nas respostas do Telê */
  fases:[
    {w:"Dias 0 a 30", n:"Entender e organizar", foco:"P", cols:[14,29,15,13,13,16],
      obj:"Conhecer o clube inteiro por dentro, com números confiáveis e sem mudanças precipitadas.",
      nota:"Neste primeiro ciclo entram a Diretoria, os quatro núcleos de prioridade 1 e o CSC, tratado aqui como um núcleo de apoio: ele não tem receita própria e responde por custo, prazo e qualidade do atendimento. O Futebol Feminino, as Lojas SAO e o Clube Social começam nas fases seguintes, mas os contratos e as despesas deles já fazem parte do levantamento geral.",
      nucs:[
        {n:"Diretoria", s:"Gestão do grupo, metas e prestação de contas",
          P:["Conversar com o Presidente, o Vice, cada diretor e quem já passou por elas","Registrar o que já funciona e deve ser mantido","Combinar com a auditoria e o Compliance o método e o acesso aos contratos","Definir com o Presidente, o Vice-Presidente e Finanças os indicadores, as metas do grupo e a reunião semanal","Verificar se já existe um plano de gestão de crise e mapear os principais riscos"],
          D:["Montar o banco de dados, começando pelos 50 maiores contratos","Levantar a despesa de 2026 por área e por fornecedor"],
          C:["Conferir os números com finanças e auditoria"],
          A:["Entregar o diagnóstico, com as decisões que ele pede","Escolher cinco ganhos rápidos para a fase seguinte"],
          kr:[{i:"50 maiores contratos no banco de dados, com dono, valor e vencimento", b:"A apurar", m:"100%", x:1},{i:"Base de custos de 2026 aprovada, por área", b:"Não há", m:"Até o dia 30", x:1}]},
        {n:"Centro de Serviços Compartilhados (CSC)", s:"Entender como as áreas de apoio atendem aos núcleos",
          P:["Conhecer a rotina de finanças, jurídico, infraestrutura, comunicação, marketing, comercial, tecnologia e pessoas","Levantar equipe, sistemas e custo de cada área","Perguntar aos núcleos o que funciona bem e o que atrasa no atendimento","Identificar atividades repetidas em mais de um núcleo","Escolher e mapear dois processos críticos, como compras e contas a pagar"],
          C:["Validar o mapa dos processos com quem executa"],
          kr:[{i:"Áreas com equipe, sistemas e custo levantados", b:"A apurar", m:"100%"},{i:"Processos críticos mapeados e validados", b:"A apurar", m:"2"}]},
        {n:"Futebol Profissional Masculino", s:"Entender o que o futebol precisa da operação",
          P:["Conversar com o Diretor Esportivo, a comissão técnica e as equipes de apoio","Acompanhar a rotina do CT da Barra Funda em dia de treino, em véspera de jogo e em viagem","Levantar o calendário do semestre e os custos de viagem, hospedagem e alimentação","Verificar os contratos de serviço e as manutenções programadas do CT","Entender o que falta para um P&L próprio, com e sem a venda de atletas","Escolher e mapear dois processos críticos, como viagens e compras do CT"],
          C:["Validar o mapa dos processos com quem executa"],
          kr:[{i:"Processos críticos mapeados e validados", b:"A apurar", m:"2"},{i:"Avaliação do P&L próprio: o que falta, quem faz e em quanto tempo", b:"Não há", m:"Até o dia 30"}]},
        {n:"Cotia", s:"Conhecer o caminho do atleta, da captação ao profissional",
          P:["Visitar a estrutura em dia de treino, de jogo e de rotina escolar","Conversar com os responsáveis por captação, comissões técnicas, saúde, educação e alojamento","Levantar o custo por categoria e as reformas programadas","Conferir, com o jurídico e o Compliance, as licenças e as regras de proteção aos jovens","Entender o que falta para um P&L próprio, inclusive o valor do atleta que sobe","Escolher e mapear dois processos críticos, como captação e alojamento"],
          C:["Validar o mapa dos processos com quem executa"],
          kr:[{i:"Processos críticos mapeados e validados", b:"A apurar", m:"2"},{i:"Categorias com custo levantado", b:"A apurar", m:"100%"},{i:"Avaliação do P&L próprio", b:"Não há", m:"Até o dia 30"}]},
        {n:"Morumbi", s:"Ver o estádio funcionar em todas as situações",
          P:["Fazer visitas técnicas estruturadas em dia de jogo, em dia de show ou evento e em dia comum","Conversar com os responsáveis por gramado, manutenção, segurança e limpeza","Conversar também com quem cuida de contratos, camarotes, lojas, restaurantes, museu e tecnologia","Verificar as reformas programadas, com escopo, custo e prazo","Conferir a validade de licenças e laudos e os planos de segurança e emergência","Cruzar o calendário de jogos e shows com o descanso do gramado","Definir os principais indicadores, como margem por evento e custo de manutenção","Entender o que falta para um P&L próprio","Escolher e mapear dois processos críticos, como a montagem de eventos e a manutenção do gramado"],
          D:["Acompanhar a estreia da Ticketmaster na bilheteria, jogo a jogo"],
          C:["Validar o mapa dos processos com quem executa","Comparar filas, falhas e reclamações de um jogo para o outro"],
          kr:[{i:"Visitas técnicas com relatório", b:"Zero", m:"Ao menos 1 em cada tipo de dia, conforme o calendário"},{i:"Processos críticos mapeados e validados", b:"A apurar", m:"2"},{i:"Avaliação do P&L próprio", b:"Não há", m:"Até o dia 30"}]},
        {n:"Marca, Sócio-Torcedor e Mídia", s:"Ouvir o torcedor e não perder o prazo dos naming rights",
          P:["Conversar com marketing, comunicação, comercial, licenciamento e atendimento","Ouvir sócios, ex-sócios e torcedores de fora de São Paulo","Estudar os patrocínios vigentes: entregas, prazos e renovações","Conhecer o plano de passagem do sócio-torcedor para a Ticketmaster","Entender o que falta para um P&L próprio","Escolher e mapear dois processos críticos, como adesão de sócios e atendimento"],
          D:["Reunir os dados de público e exposição e apoiar o comercial na rodada de propostas dos naming rights","Revisar os links e completar as páginas do site"],
          C:["Validar o mapa dos processos com quem executa","Conferir a base de sócios ativos antes da passagem"],
          kr:[{i:"Propostas formais de naming rights em análise", b:"A apurar", m:"3", x:1},{i:"Pontos do site previstos para esta fase, resolvidos", b:"Lista inicial", m:"100%", x:1},{i:"Processos críticos mapeados e validados", b:"A apurar", m:"2"},{i:"Avaliação do P&L próprio", b:"Não há", m:"Até o dia 30"}]}
      ]},
    {w:"Dias 31 a 100", n:"Testar e colher ganhos rápidos", foco:"PDC", cols:[14,20,23,16,12,15],
      obj:"Fechar os naming rights e provar, em poucas frentes, que dá para gastar menos sem piorar o serviço.",
      nota:"O Futebol Feminino e as Lojas SAO, de prioridade 2, entram nesta fase e começam pelo planejamento, como os outros núcleos fizeram no primeiro ciclo. O Clube Social entra na fase seguinte.",
      nucs:[
        {n:"Diretoria", s:"Gestão do grupo, metas e prestação de contas",
          P:["Ordenar as frentes por economia e dificuldade","Propor, com finanças e auditoria, a meta de corte e o orçamento de cada núcleo","Desenhar as regras do P&L e dos acertos entre núcleos"],
          D:["Completar o banco de dados de contratos","Renegociar com os 20 maiores fornecedores de serviços","Colocar em uso a primeira versão do painel de indicadores","Apoiar a Diretoria de ESG, Riscos e Compliance na formação do Comitê de Gestão de Crise, com papéis definidos e reuniões mensais, e numa simulação"],
          C:["Comparar a economia assinada com a fatura paga","Conferir o P&L com a contabilidade"],
          A:["Levar ao Presidente o que a auditoria recomenda mudar"],
          kr:[{i:"Economia anualizada, já assinada em contrato", b:"Zero", m:"Um terço da meta de corte aprovada", x:1},{i:"Plano de gestão de crise", b:"A apurar", m:"Aprovado e simulado"}]},
        {n:"Centro de Serviços Compartilhados (CSC)", s:"Combinar prazos e testar um jeito mais simples de atender",
          P:["Definir o que fica no CSC e o que continua em cada núcleo","Combinar com os núcleos prazos de atendimento por tipo de pedido","Propor um critério simples para dividir o custo do CSC"],
          D:["Testar a nova política de compras em duas áreas","Testar um canal único de pedidos, começando por suprimentos e tecnologia","Começar a automatizar contas a pagar e conferência de notas"],
          C:["Medir toda semana os pedidos atendidos no prazo","Comparar o tempo de compra e de pagamento com o do mapa inicial"],
          A:["Ajustar a política de compras antes de levá-la às outras áreas"],
          kr:[{i:"Áreas com a nova política de compras em teste", b:"Zero", m:"2"},{i:"Pedidos atendidos no prazo, nas áreas em teste", b:"A apurar", m:"80%"}]},
        {n:"Futebol Profissional Masculino", s:"Dar apoio melhor ao time, com custo conhecido",
          P:["Combinar com o Diretor Esportivo a agenda de viagens e serviços até o meio do ano"],
          D:["Testar o novo processo de viagens e de compras do CT","Negociar hospedagem, transporte e alimentação por período, e não jogo a jogo","Fechar o P&L gerencial, com e sem a venda de atletas"],
          C:["Comparar o custo de cada viagem com o de 2026","Ouvir a comissão técnica sobre a qualidade do apoio"],
          kr:[{i:"P&L gerencial do 1º trimestre", b:"Não há", m:"Fechado"},{i:"Viagens com custo apurado", b:"A apurar", m:"100%"}]},
        {n:"Cotia", s:"Saber quanto custa formar e quanto retorna",
          P:["Definir com a coordenação da base os indicadores de formação","Planejar o piloto de visita guiada, com regras que protejam a rotina dos jovens"],
          D:["Testar melhorias nos dois processos mapeados","Calcular o custo por atleta que chega ao profissional","Fechar o P&L gerencial"],
          C:["Comparar o custo por categoria com as promoções e os minutos no time principal"],
          kr:[{i:"P&L gerencial do 1º trimestre", b:"Não há", m:"Fechado"},{i:"Custo por atleta promovido", b:"A apurar", m:"Calculado, por geração"}]},
        {n:"Morumbi", s:"Descobrir quanto sobra de cada jogo e de cada evento",
          P:["Definir o padrão de serviço de limpeza, segurança e manutenção, para negociar em conjunto na fase seguinte","Montar, com futebol e eventos, um calendário único do estádio"],
          D:["Apurar o custo de cada jogo e de cada evento, com o efeito no gramado","Testar melhorias nos dois processos mapeados","Fechar o P&L gerencial"],
          C:["Repetir as visitas técnicas e comparar com as primeiras","Comparar a margem dos eventos com o custo de jogar fora"],
          A:["Corrigir os pontos do dia de jogo que mais geraram reclamação"],
          kr:[{i:"Jogos e eventos com margem apurada", b:"A apurar", m:"100%", x:1},{i:"P&L gerencial do 1º trimestre", b:"Não há", m:"Fechado"}]},
        {n:"Marca, Sócio-Torcedor e Mídia", s:"Assinar os naming rights e migrar os sócios sem perdas",
          P:["Desenhar o novo site, com calendário único e experiências","Planejar as ativações do novo parceiro dos naming rights"],
          D:["Apoiar o comercial e o jurídico na negociação e na assinatura dos naming rights","Preparar a passagem do sócio-torcedor: teste com um grupo pequeno, aviso aos sócios e atendimento reforçado","Fechar o P&L gerencial"],
          C:["Acompanhar toda semana quantos sócios mudaram de plataforma e quantos cancelaram"],
          A:["Contatar, um a um, os sócios que ficaram pelo caminho"],
          kr:[{i:"Naming rights", b:"Sem contrato para 2027", m:"Assinado, acima de R$ 25 milhões por ano", x:1},{i:"Sócios ativos na nova plataforma, 30 dias após a virada", b:"Zero", m:"95% da base", x:1},{i:"P&L gerencial do 1º trimestre", b:"Não há", m:"Fechado"}]},
        {n:"Futebol Feminino e Demais Modalidades", s:"Conhecer a rotina e o que falta para crescer",
          P:["Conversar com as comissões, as atletas e os responsáveis por cada modalidade","Acompanhar treino, jogo e viagem","Levantar custos, patrocínios próprios e projetos incentivados","Escolher e mapear dois processos críticos"],
          C:["Validar o mapa dos processos com quem executa"],
          kr:[{i:"Processos críticos mapeados e validados", b:"A apurar", m:"2"},{i:"Modalidades com custo e receita levantados", b:"A apurar", m:"100%"}]},
        {n:"Lojas SAO", s:"Entender cada loja e cada canal de venda",
          P:["Visitar lojas de perfis diferentes e comprar na SAO Store como um torcedor","Conversar com as equipes das lojas e estudar o modelo de contrato","Levantar vendas, estoque e prazos de entrega, inclusive fora do estado","Escolher e mapear dois processos críticos, como reposição e entrega"],
          C:["Validar o mapa dos processos com quem executa"],
          kr:[{i:"Processos críticos mapeados e validados", b:"A apurar", m:"2"},{i:"Lojas com vendas e estoque levantados", b:"A apurar", m:"100%"}]}
      ]},
    {w:"Dias 101 a 180", n:"Ampliar e deixar rodando", foco:"CA", cols:[14,14,17,19,21,15],
      obj:"Avaliar o que foi feito, registrar as lições aprendidas e levar o que funcionou a todos os núcleos, com dono, rotina e indicador.",
      nota:"O Clube Social, de prioridade 3, entra nesta fase. Para os outros núcleos, o maior peso está em comparar resultados, corrigir e padronizar.",
      nucs:[
        {n:"Diretoria", s:"Gestão do grupo, metas e prestação de contas",
          P:["Recalibrar as metas com as conclusões da auditoria"],
          C:["Comparar o semestre com o orçamento, núcleo por núcleo","Checar, com o Compliance, uma amostra das compras","Reunir com cada líder as lições aprendidas"],
          A:["Garantir que cada processo tenha dono, documento e indicador","Encerrar o que não deu resultado e explicar o motivo","Apresentar o relatório semestral e o plano do ciclo seguinte"],
          kr:[{i:"Despesa mensal de junho, comparada com a base de 2026", b:"Base aprovada", m:"No ritmo da meta de corte", x:1},{i:"Núcleos com P&L fechado até o dia 15 do mês seguinte", b:"4", m:"7", x:1},{i:"Receita sem a venda de atletas, sobre a despesa operacional", b:"Cerca de 78% em 2025 (estimativa)", m:"Em alta, medida todo mês", x:1}]},
        {n:"Centro de Serviços Compartilhados (CSC)", s:"Atender a todos os núcleos com prazo, custo e qualidade conhecidos",
          P:["Planejar o treinamento das equipes nos novos processos"],
          D:["Concluir a automação de contas a pagar e conferência de notas","Levar o canal único de pedidos às demais áreas do CSC"],
          C:["Comparar o custo do CSC com o uso de cada núcleo","Ouvir os núcleos sobre a qualidade do atendimento"],
          A:["Levar a política de compras a todos os núcleos, com cotação registrada em sistema","Ajustar prazos, equipes e a divisão do custo entre os núcleos","Padronizar os dois processos testados"],
          kr:[{i:"Compras feitas com cotação registrada, em valor", b:"A apurar", m:"90%", x:1},{i:"Pedidos atendidos no prazo, em todas as áreas do CSC", b:"Resultado do teste", m:"90%"}]},
        {n:"Futebol Profissional Masculino", s:"Transformar o que funcionou em rotina",
          P:["Preparar a agenda de viagens e serviços do segundo semestre"],
          C:["Comparar o custo de viagens e serviços com o da fase anterior","Avaliar com o Diretor Esportivo se o apoio ao time melhorou"],
          A:["Padronizar os processos de viagens e de compras do CT","Corrigir o que atrapalhou a rotina do time"],
          kr:[{i:"Viagens feitas pelo novo processo", b:"Zero", m:"100%"},{i:"Avaliação da comissão técnica sobre o apoio", b:"A apurar", m:"Melhor do que na fase anterior"}]},
        {n:"Cotia", s:"Abrir a casa com cuidado e medir o efeito",
          D:["Fazer um piloto de visita guiada"],
          C:["Medir a satisfação dos visitantes e o efeito na rotina dos jovens","Comparar o P&L do semestre com o orçamento"],
          A:["Decidir se a visita guiada continua, muda ou termina","Padronizar os dois processos testados"],
          kr:[{i:"Piloto de visita guiada", b:"Não há", m:"Feito e avaliado"},{i:"Processos críticos documentados e em uso", b:"Zero", m:"2"}]},
        {n:"Morumbi", s:"Escolher melhor os eventos e gastar menos para operar",
          P:["Montar o calendário do segundo semestre: masculino, feminino, shows e descanso do gramado","Definir, com a Live Nation, o cronograma das obras previstas no contrato"],
          D:["Negociar em conjunto limpeza, segurança e manutenção de Morumbi, Barra Funda, Cotia e clube social"],
          C:["Classificar os eventos por margem","Conferir se o nível de serviço foi mantido nos novos contratos"],
          A:["Rever os eventos de pior margem","Padronizar o roteiro de dia de jogo e de dia de evento"],
          kr:[{i:"Custo dos contratos de limpeza, segurança e manutenção", b:"A apurar", m:"−10%, com o mesmo nível de serviço", x:1},{i:"Jogos e eventos no roteiro padrão", b:"Zero", m:"100%"}]},
        {n:"Marca, Sócio-Torcedor e Mídia", s:"Fazer a base de sócios voltar a crescer",
          D:["Publicar a primeira versão do novo site, com calendário único e experiências","Unir os cadastros de sócio, ingresso e loja, com consentimento do torcedor, conforme a LGPD","Testar ações com os sócios em risco de cancelar"],
          C:["Ouvir os sócios que cancelaram","Acompanhar as entregas do novo contrato de naming rights","Medir o uso do novo site"],
          A:["Ajustar planos, benefícios e atendimento com base no que os sócios disseram","Ampliar as ações de retenção que funcionaram"],
          kr:[{i:"Sócios-torcedores ativos", b:"38,6 mil", m:"45 mil", x:1},{i:"Primeira versão do novo site", b:"Não há", m:"No ar até o dia 180"}]},
        {n:"Futebol Feminino e Demais Modalidades", s:"Dar o primeiro passo para a autossuficiência",
          D:["Abrir o P&L do núcleo","Testar melhorias nos dois processos mapeados"],
          C:["Comparar a receita própria com o custo de cada modalidade"],
          A:["Ajustar o caminho para a autossuficiência em três anos, prevista no programa"],
          kr:[{i:"P&L mensal", b:"Não há", m:"Fechado até o dia 15 do mês seguinte"},{i:"Parcela do custo coberta por receita própria", b:"A apurar", m:"Medida todo mês"}]},
        {n:"Lojas SAO", s:"Vender melhor, dentro e fora do estado",
          D:["Abrir o P&L por loja e por canal","Testar melhorias em reposição e entrega"],
          C:["Comparar margem e giro de estoque entre as lojas"],
          A:["Levar às outras lojas o que funcionou nas melhores","Corrigir os prazos de entrega fora do estado"],
          kr:[{i:"Lojas e canais com margem apurada", b:"A apurar", m:"100%"},{i:"P&L mensal", b:"Não há", m:"Fechado até o dia 15 do mês seguinte"}]},
        {n:"Clube Social", s:"Conhecer a casa do associado",
          P:["Visitar a estrutura em dia útil e em fim de semana","Conversar com associados, funcionários e responsáveis por cada área","Levantar contratos, obras e manutenções programadas","Escolher e mapear dois processos críticos"],
          D:["Abrir o P&L do núcleo"],
          C:["Validar o mapa dos processos com quem executa"],
          kr:[{i:"Processos críticos mapeados e validados", b:"A apurar", m:"2"},{i:"P&L mensal", b:"Não há", m:"Fechado até o dia 15 do mês seguinte"}]}
      ]}
  ],
  depois:[
    {t:"Orçamento de 2028 por núcleo", d:"Construído em conjunto com Finanças, é o primeiro com um ano de P&L gerencial para comparar."},
    {t:"Segundo ciclo de melhoria", d:"Novos processos e contratos, escolhidos pelo que os primeiros 180 dias mostraram."},
    {t:"Experiências em escala", d:"Ampliar o que o piloto de Cotia e os dias sem jogo no Morumbi provarem que funciona."},
    {t:"Dados para o estudo do modelo de clube", d:"O programa prevê um estudo independente no primeiro ano. Núcleos com resultado conhecido dão a ele uma base melhor."}
  ],
  perguntas:["A Diretoria de Operações faz sentido para a nova gestão? Se sim, com que escopo e com quais alçadas?","Como será a estrutura executiva e quando cada uma das posições vagas deve ser ocupada?","Como e por quem será conduzida a auditoria dos contratos e de P&L?","Qual base de custos a gestão vai considerar para medir o corte de despesas?","Qual é o status da migração do sócio-torcedor para a nova plataforma?","Quais compromissos do programa são prioridade nos primeiros 100 dias?","Como operações se relaciona com as diretorias estatutárias e com os Conselhos?","Qual será o nível de autonomia de decisões do Diretor de Operações?"]
};

/* ---------- Por que eu ---------- */
const PORQUE = {
  apres:"Sou Bruno Glória Nogueira, executivo de operações há quase 20 anos, com passagens como COO em distribuição para a área da saúde e em eventos para a indústria farmacêutica. No vídeo, conto em pouco mais de um minuto quem sou e por que preparei este plano.",
  selecao:"Este site mostra a minha visão sobre a operação do clube. Ele não é uma tentativa de evitar um processo seletivo: se o São Paulo decidir abrir a posição, estou à disposição para cumprir todas as etapas que se fizerem necessárias, em um processo conduzido pelo RH do clube.",
  video:"https://youtu.be/MY2-veKdeRM", /* vídeo de teste: trocar pelo link oficial */
  torcedor:"Sou mineiro, de uma família de atleticanos, e escolhi o São Paulo quando tinha aproximadamente 10 anos, em uma das épocas mais vencedoras do clube, a do São Paulo de Telê Santana. Cresci com a camisa tricolor, e aos 18, assim que pude viajar sozinho, fui conhecer o Morumbi. Hoje divido essa paixão com a minha esposa, também são-paulina, assim como a família dela. Ver o clube passar por esta fase dói. E é por isso que eu não quero mais só assistir: quero ajudar a reconstruí-lo, contando com toda a minha experiência profissional e acadêmica.",
  profissional:"Há quase 20 anos estruturo operações e equipes comerciais em saúde, varejo óptico e distribuição. Fui COO por 16 anos de um distribuidor que foi o maior distribuidor Alcon do Brasil (2012 a 2016); fui franqueado de duas lojas de uma rede da EssilorLuxottica; e fui COO de uma consultoria que organizou mais de 250 encontros científicos em mais de 20 cidades para a indústria farmacêutica. Sou formado em Ciência da Computação, com pós-graduação pela FDC e mestrado em Administração, e acredito numa ordem para implantar mudanças: primeiro pessoas, depois processos, por fim tecnologia.",
  fatos:[
    {v:"−27%", t:"de despesas na Synapse, de um ano para o outro (2024 contra 2025)", u:"Custos"},
    {v:"#1", t:"maior distribuidor Alcon do Brasil de 2012 a 2016, com +72% de faturamento nos meus três primeiros anos", u:"Receita"},
    {v:"250+", t:"eventos operados em mais de 20 cidades, com NPS acima de 85", u:"Eventos"},
    {v:"6 → 3 dias", t:"no prazo de entrega, com a reposição automatizada de mais de 8.600 itens", u:"Processos"}
  ],
  assocIntro:"Um clube também é uma associação: tem estatuto, associados, Conselho e diretores voluntários. Somando duas associações, foram mais de dez anos em cargos de diretoria, inclusive com atuação junto ao poder público. É uma experiência que ajuda a trabalhar com respeito às instâncias do São Paulo.",
  assoc:[
    {n:"Associação Gato Mineiro (AGM)", c:"Cofundador e Presidente", q:"2013 a 2021", d:"Organização das quatro únicas exposições felinas internacionais de Minas Gerais, com patrocinadores, orçamentos de até R$ 150 mil e até 15 mil visitantes."},
    {n:"Câmara de Dirigentes Lojistas (CDL) de Itajubá", c:"Diretor Comercial e de Eventos", q:"2019 a 2022", d:"Gestão da decoração natalina da cidade, com orçamento de até R$ 400 mil, e atuação junto ao poder público na pandemia, revertendo a cassação de alvarás do comércio local."}
  ],
  missao:"Assim como o presidente Marcelo, eu também estou preparado para assumir, junto ao time dele, essa que será a maior missão da minha vida!",
  fotos:[
    {src:"fotos/01-com-mae-recorte.jpg", pos:"50% 12%", k:"Adolescente", t:"Em viagem com a minha mãe, já com a camisa do São Paulo."},
    {src:"fotos/02-sofa-camisa-spfc.jpg", pos:"8% 50%", k:"Em casa", t:"Com os meus irmãos mais velhos, de novo de camisa tricolor."},
    {src:"fotos/03-morumbi-idolos.jpg", pos:"50% 75%", k:"Aos 18 anos", t:"A primeira visita ao Morumbi, diante dos maiores ídolos do clube."},
    {src:"fotos/04-morumbi-gramado.jpg", pos:"30% 65%", k:"Aos 18 anos", t:"À beira do gramado, junto ao escudo do clube."},
    {src:"fotos/05-morumbi-com-esposa.jpg", k:"Hoje", t:"Com a minha esposa, também são-paulina, no estádio.", wide:true}
  ],
  portfolio:"https://brunoglorianogueira.github.io/"
};

/* ---------- Perguntas sugeridas ao assistente ---------- */
const FAQ = [
  ["Por que começar pelos contratos?","Porque eles são, ao mesmo tempo, a base da auditoria prevista para os 100 primeiros dias e o mapa de onde está o dinheiro. Com um banco de dados único (dono, valor, vencimento, reajuste e multa), a gestão sabe o que renegociar primeiro, o que não renovar e o que precisa de investigação. Sem ele, qualquer meta de corte vira estimativa."],
  ["Como cortar custos sem perder receita?","Com três cuidados. Primeiro, aprovar no início uma base de comparação, para que o corte seja medido no realizado. Segundo, começar pelo que não toca o torcedor: contratos, compras e processos. Terceiro, proteger o que gera receita, como o estádio e o sócio-torcedor. O tamanho do corte depende da auditoria inicial, como prevê o programa da nova gestão. As alavancas estão na seção \"Custos e eficiência\"."],
  ["Qual o papel de operações no futebol?","Apoio, e não decisão técnica. A proposta não é para o cargo de Diretor de Futebol: elenco, comissão técnica e contratações ficam com o executivo dessa área. Operações pode cuidar de logística, viagens, estrutura dos CTs, organização dos contratos e dos números que ajudam o futebol a decidir, como a folha sobre a receita recorrente."],
  ["Por que o sócio-torcedor é prioridade?","Porque é receita recorrente que depende diretamente da operação, e porque a base encolheu: eram 48.281 sócios no ranking do ge de janeiro de 2026, e o site do programa mostrava 38.611 em 2 de dezembro. Além disso, a operação passa para a Ticketmaster em 2027. Bem conduzida, a mudança vira um relançamento; mal conduzida, vira cancelamento."],
  ["Por que olhar o clube como um grupo?","Porque uma conta única esconde o que funciona e o que não funciona. Com orçamento e P&L próprios, dá para ver quanto sobra de um show no Morumbi, quanto custa formar um atleta em Cotia e se as lojas se pagam. É o modelo de uma holding com um Centro de Serviços Compartilhados. O programa da nova gestão já propõe isso para o clube social, e a ideia é estender a lógica aos outros núcleos. A independência é de gestão: não é preciso criar empresas novas para começar."],
  ["Como o plano respeita o PIT?","O Programa de Integridade Tricolor é ponto de partida, e não uma etapa posterior. Na prática: fornecedores verificados antes da contratação, conflitos de interesse declarados, alçadas de aprovação registradas e compras conferidas por amostragem com o Compliance. A proposta é trabalhar ao lado da Diretoria de ESG, Riscos e Compliance."],
  ["E o trabalho que já foi feito no clube?","Ele é o ponto de partida. Muita gente dedicou anos ao São Paulo, e o plano começa por ouvir essas pessoas e registrar o que já funciona e deve ser mantido. O Programa de Integridade Tricolor, as lojas SAO, o contrato com a Live Nation e o acordo com a Ticketmaster são exemplos de bases já montadas. A proposta é dar continuidade e método, e mudar só o que os dados mostrarem que pode melhorar."],
  ["E a SAF?","O plano não toma posição sobre a SAF. O programa da nova gestão prevê um estudo independente no primeiro ano, comparando os modelos, e o debate nos órgãos do clube. O que operações faz é deixar a casa pronta para qualquer decisão: contratos organizados, resultado de cada núcleo conhecido, governança clara e dados confiáveis."],
  ["Vai mudar toda a estrutura do clube?","Não. A proposta é criar organização dentro do que já existe, aos poucos: começar com as pessoas e as diretorias atuais, melhorar a rotina antes de mexer no organograma, testar em poucas áreas e só ampliar o que funcionar. Se a nova gestão criar a Diretoria de Operações, ela ficaria ao lado da Esportiva, respondendo ao Presidente no dia a dia, como as demais, com respeito ao Estatuto e aos Conselhos."],
  ["O Diretor de Operações seria um CEO?","Não. O São Paulo não tem CEO, e a proposta não cria um. O Diretor de Operações responde ao Presidente, como as outras diretorias, não comanda nenhuma delas e tem escopo próprio: projetos, processos, contratos e indicadores. As alçadas propostas estão na seção \"Operação\"."],
  ["Este site substitui um processo seletivo?","Não. Ele mostra a visão do Bruno sobre a operação do clube. Se o São Paulo decidir abrir a posição, ele está à disposição para cumprir todas as etapas de um processo conduzido pelo RH do clube."],
  ["Como é a primeira semana?","Ouvir antes de mudar: conhecer o Presidente e cada diretor, entender como cada um trabalha, combinar com a auditoria e o Compliance o acesso aos contratos e acompanhar a estreia da Ticketmaster na bilheteria. Ao final dos primeiros 30 dias, a gestão recebe um diagnóstico escrito e uma lista de ganhos rápidos."]
];

/* ---------- Estrutura de gestão, crise, formação e transparência ---------- */
const DIRETORIA_URL = "https://www.saopaulofc.net/institucional/diretoria/";
const ESTRUTURA = {
  intro:"No São Paulo, as diretorias respondem diretamente à Presidência, e os Conselhos orientam, aprovam e fiscalizam. A proposta mantém esse desenho. A cadeira de Diretor Esportivo está vaga hoje. A Diretoria de Operações é uma ideia deste plano: não há informação pública sobre ela, e criá-la, ou não, é decisão do Presidente. Se criada, ficaria ao lado da Esportiva, e as diretorias que já existem continuam como estão, todas na mesma Diretoria.",
  conselhos:["Conselho Deliberativo","Conselho de Administração","Conselho Consultivo","Conselho Fiscal"],
  futebol:"Elenco, comissão técnica, contratações e o resultado em campo.",
  operacoes:"Processos, contratos, projetos e indicadores, para que o futebol e as outras áreas trabalhem melhor.",
  esporte:{n:"Esportiva", f:"Elenco, comissão técnica, contratações e desempenho em campo.", o:"Operações organiza viagens, centros de treinamento, contratos e custos do departamento, sem interferir nas decisões técnicas."},
  dirs:[
    {n:"Finanças", f:"Caixa, dívida, orçamento e contabilidade.", o:"Operações levanta custos por área e por contrato; Finanças valida os números e conduz, em conjunto, o orçamento, as metas e o P&L de cada núcleo."},
    {n:"Jurídico", f:"Contratos, contencioso e segurança jurídica.", o:"Operações organiza o banco de dados de contratos, com dono, vencimento e alerta; o Jurídico define as regras e revisa o que for preciso."},
    {n:"ESG, Riscos e Compliance", f:"Integridade, riscos e cumprimento do PIT, com independência.", o:"Compras e processos desenhados com o Compliance desde o início; ele confere por amostragem, com independência, e coordena o Comitê de Gestão de Crise."},
    {n:"Infraestrutura", f:"Estádio, centros de treinamento, obras, manutenção e suprimentos.", o:"Calendário único, custo por jogo e por evento e negociação conjunta de serviços, com Infraestrutura à frente da execução e das compras."},
    {n:"Comunicação", f:"Imprensa, canais oficiais e posicionamento do clube.", o:"Operações reúne os fatos e os números; a Comunicação decide o que e como comunicar, inclusive no canal de bastidores e nas crises."},
    {n:"Marketing", f:"Marca, patrocínios, sócio-torcedor, CRM, campanhas e, com os parceiros, o preço do ingresso e dos planos de sócio.", o:"Operações apoia com dados da jornada do torcedor e com a execução das entregas aos patrocinadores; as decisões de marca e de preço ficam com o Marketing."}
  ],
  nota:"A divisão de responsabilidades é a minha leitura de fora, a confirmar com cada diretor. O desenho final e as nomeações cabem ao Presidente e às instâncias previstas no Estatuto.",
  naoCeo:[
    "**Reporta ao Presidente no dia a dia**, como as outras diretorias.",
    "**Não comanda as outras diretorias.** Trabalha ao lado delas, e cada uma mantém as suas decisões.",
    "**Tem escopo próprio:** projetos, processos, contratos e indicadores. Futebol, finanças, marca e comunicação continuam com quem já responde por eles."
  ],
  alcadas:[
    {t:"Processos, rotinas e indicadores das áreas de apoio", o:"Decide, com a área envolvida", p:"Acompanha pelo painel", c:"–"},
    {t:"Prioridade e prazo dos projetos do programa", o:"Propõe", p:"Aprova", c:"Recebem nos relatórios"},
    {t:"Compras e contratos de serviço", o:"Dentro da alçada aprovada, com cotação e conferência do Compliance", p:"Acima da alçada, com Jurídico e Finanças", c:"Quando o Estatuto exigir"},
    {t:"Orçamento e metas de cada núcleo", o:"Propõe, em conjunto com Finanças", p:"Aprova", c:"Orçamento anual, conforme o Estatuto"},
    {t:"Criar, fundir ou extinguir áreas e cargos", o:"Pode sugerir, não decide", p:"Decide", c:"Quando o Estatuto exigir"},
    {t:"Decisões técnicas do futebol", o:"Não decide", p:"Com o Diretor Esportivo", c:"–"},
    {t:"Contratos longos e grandes ativos (naming rights, estádio, dívida)", o:"Apoia com dados e execução", p:"Decide, com as diretorias responsáveis", c:"Conforme o Estatuto"}
  ],
  alcadasNota:"Proposta inicial. Os valores de cada alçada e o que precisa de aprovação dos Conselhos seguem o Estatuto e as regras que o clube já tiver.",
  regras:[
    "**Começar com quem já está lá.** Antes de criar cargo ou área, entender quem faz o quê e dar a essas pessoas processo, dado e prioridade.",
    "**Mudar a rotina antes do organograma.** O P&L de cada núcleo pode começar como um controle gerencial, com as equipes atuais. A estrutura só muda se a prática mostrar que precisa.",
    "**Um passo de cada vez.** Testar em duas áreas, medir, corrigir e só então ampliar. Uma melhoria pequena que fica vale mais do que uma grande reforma que para no meio.",
    "**Construir junto.** Um clube tem história, associados e Conselhos. Mudança que dura é a que foi explicada, ouvida e combinada com cada instância."
  ]
};
const CRISE = {
  intro:"Todo clube grande passa por crises, e o maior prejuízo costuma vir do improviso: versões diferentes, áreas paradas e profissionais sem saber o que dizer. A proposta é ter um Comitê de Gestão de Crise pequeno, com papéis definidos antes do problema, para que o restante do clube continue trabalhando. O comitê se reúne todo mês, e não só quando a crise chega, para olhar os temas sensíveis antes que se tornem críticos: atuar de forma preventiva, e não apenas reativa. Se essa estrutura já existir, o trabalho é reforçá-la. A coordenação fica com a Diretoria de ESG, Riscos e Compliance; se a crise envolver diretamente essa diretoria, quem coordena é o Jurídico.",
  papeis:[
    {n:"Presidente e Vice", d:"Não precisam estar em toda reunião. Recebem o resumo de cada encontro; o Presidente toma as decisões finais nos casos graves, e o Vice o substitui quando necessário."},
    {n:"Comunicação", d:"Fala pelo clube, com uma versão só, e atende a imprensa."},
    {n:"Jurídico", d:"Avalia riscos, orienta o que pode ser dito e feito, e coordena o comitê se a crise envolver a Diretoria de ESG, Riscos e Compliance."},
    {n:"ESG, Riscos e Compliance", d:"Coordena o comitê e conduz a apuração, com independência."},
    {n:"Operações", d:"Apoia a coordenação: prepara a pauta mensal, reúne os fatos e mantém jogos, contratos e serviços funcionando."},
    {n:"Área envolvida", d:"Entra conforme o caso, inclusive a área esportiva, e traz quem conhece o assunto."}
  ],
  etapas:[
    {t:"Prevenir", q:"Antes", d:"Reunião mensal do comitê sobre os temas sensíveis, mapa dos principais riscos, contatos atualizados, porta-voz definido e ao menos uma simulação por ano."},
    {t:"Reunir os fatos", q:"Primeira hora", d:"Acionar o comitê, separar o que é fato do que é boato e preservar documentos."},
    {t:"Responder", q:"No mesmo dia", d:"Posição oficial curta e verdadeira, inclusive sobre o que ainda não se sabe. Funcionários são avisados antes ou junto com a imprensa."},
    {t:"Proteger a rotina", q:"Enquanto durar", d:"Só o comitê cuida da crise. Futebol, estádio, lojas e atendimento seguem com a agenda normal e uma orientação clara."},
    {t:"Aprender", q:"Depois", d:"Registrar o que aconteceu, corrigir o processo que falhou e prestar contas do que mudou."}
  ]
};
const FORMACAO = {
  intro:"Boa parte da gestão de um clube é a mesma de qualquer empresa: pessoas, contratos, caixa, processos e atendimento. O que é próprio do futebol fica com o Diretor Esportivo, mas quero entender cada vez melhor o ambiente em que ele trabalha. Por isso, assumo o compromisso de estudar com frequência na CBF Academy, sem tirar o foco da operação.",
  trilha:[
    {q:"Primeiro passo", n:"Gestão de Futebol", c:"160 horas, on-line", d:"A visão geral: governança, finanças, comunicação, direito desportivo, estádios e departamento de futebol.", u:"https://cbfacademy.com.br/escola-gestao-e-negocios/gestao-de-futebol/"},
    {q:"Em seguida", n:"Governança e Compliance no Futebol", c:"60 horas, on-line", d:"Riscos, integridade, proteção de dados e reputação, em linha com o Programa de Integridade Tricolor.", u:"https://cbfacademy.com.br/escola-gestao-e-negocios/governanca-conformidade-futebol/"},
    {q:"Depois", n:"Gestão de Centros de Treinamento", c:"40 horas, on-line", d:"Estrutura, uso e manutenção dos CTs, para apoiar melhor a Barra Funda e Cotia.", u:"https://cbfacademy.com.br/escola-gestao-e-negocios/gestao-de-ct-em-clubes-de-futebol/"},
    {q:"Mais à frente", n:"CBF Masters", c:"Programa internacional", d:"Para líderes com pelo menos cinco anos de experiência na indústria do futebol. É um objetivo de longo prazo.", u:"https://cbfacademy.com.br/master/cbf-masters/"}
  ],
  mapaIntro:"Do programa do curso de Gestão de Futebol, estes são os temas que mais valorizo e que já fazem parte da minha trajetória em operações, gestão e associações. Ao lado, onde cada um aparece neste plano e o que o curso acrescenta para o futebol.",
  mapa:[
    {m:"Estrutura, governança e organização", p:"Estrutura de gestão e regras do grupo", h:"operacao", a:"Regras e funcionamento das federações e ligas"},
    {m:"Planejamento estratégico e inovação", p:"Plano de 180 dias, com ciclo PDCA e metas", h:"plano", a:"O equilíbrio entre resultado esportivo e econômico"},
    {m:"Finanças e liderança", p:"P&L por núcleo, orçamento e alavancas de custo", h:"custos", a:"Contabilidade própria dos clubes, como o registro de atletas"},
    {m:"Comunicação e mídias", p:"Gestão de crise e canal de transparência", h:"transparencia", a:"Direitos de transmissão e relação com a imprensa esportiva"},
    {m:"Marketing e gestão comercial", p:"Naming rights, sócio-torcedor, lojas e patrocínio", h:"receitas", a:"Ativações de patrocínio no futebol"},
    {m:"Direito desportivo", p:"Contratos organizados, com apoio do Jurídico", h:"custos", a:"Contratos de atletas, direito de imagem e de arena"},
    {m:"Competições, eventos e estádios", p:"Morumbi: calendário, visitas técnicas e margem por evento", h:"plano", a:"Segurança e controle de público em dia de jogo"},
    {m:"Departamento de futebol", p:"Apoio em viagens, CTs e contratos, sem decisão técnica", h:"operacao", a:"A rotina do Diretor Esportivo, da base e da análise de desempenho"}
  ]
};
const CANAL = {
  nome:"Bruno do São Paulo",
  intro:"A prestação de contas oficial continua completa, com indicadores todo mês e balancetes a cada trimestre, como prevê o programa da nova gestão. O canal tem outro papel: aproximar o torcedor. É o São Paulo contado por alguém de dentro, com a camisa do clube, mostrando os bastidores, as pessoas que fazem tudo funcionar e o caminho até o Morumbi.",
  ritmo:[
    {q:"Toda semana", t:"Bastidores e pessoas", d:"No canal: vídeos curtos com quem faz o clube funcionar, do gramado ao escritório."},
    {q:"Antes de cada jogo", t:"Bora pro Morumbi", d:"No canal: um funcionário diferente chama a torcida, com o link para comprar o ingresso."},
    {q:"Todo mês e a cada trimestre", t:"Números oficiais", d:"No site e nos canais oficiais do clube: indicadores, balancetes, metas e explicação dos desvios."}
  ],
  bio:["O São Paulo é gigante, e eu vou te mostrar por dentro.","Bastidores, gente de casa e o caminho até o Morumbi."],
  series:[
    {k:"jogo", n:"Dia de jogo", f:"tunel.jpg", t:"O Morumbi antes de os portões abrirem", m:"8 min", d:"O estádio por trás da festa: gramado, segurança, limpeza, bilheteria e a equipe que chega antes de todo mundo."},
    {k:"gente", n:"Quem faz o São Paulo", f:"gramado.jpg", t:"Um dia com quem cuida do Morumbi", m:"6 min", d:"Entrevistas com funcionários de todas as áreas, da rouparia ao financeiro, muitos deles com décadas de casa."},
    {k:"bora", n:"Bora pro Morumbi", f:"torcida.jpg", t:"Tem jogo no sábado. Vem com a gente?", m:"0:45", d:"Antes de cada jogo em casa, um funcionário diferente chama a torcida para lotar o estádio, com o link do ingresso."},
    {k:"loja", n:"Achados da loja", f:"camisa.jpg", t:"Camisa em super promoção, só nesta semana", m:"0:30", d:"Produtos da loja oficial em grandes promoções, com link direto e cupom do canal, para medir o que vira venda."},
    {k:"cafe", n:"Café com a torcida", f:"estudio.jpg", t:"Perguntas sem filtro", m:"25 min", d:"Cafés e almoços com youtubers e influenciadores dedicados ao São Paulo, para ouvir o que a torcida está falando."}
  ],
  regras:[
    "**O canal é do clube.** O rosto é de uma pessoa, mas a conta, as senhas e o conteúdo pertencem ao São Paulo e continuam com ele se essa pessoa sair.",
    "**Tudo passa pela Comunicação.** Cada vídeo é aprovado pela Comunicação antes de ir ao ar, com Marketing na pauta e consulta ao Jurídico e ao Compliance quando o tema pedir.",
    "**Nada que atrapalhe o time.** Contratações, vestiário, lesões, negociações em andamento e dados pessoais ficam de fora.",
    "**Cada coisa no seu lugar.** O canal aproxima e convida. Números, metas e atrasos ficam na prestação de contas oficial, que segue completa.",
    "**Não é palanque.** O canal mostra o clube e as pessoas que trabalham nele. Não serve para defender a gestão, responder a críticas nem promover quem aparece nele."
  ],
  piloto:"Começar pequeno: oito semanas de teste, depois dos primeiros 30 dias e com a aprovação do Presidente e da Comunicação. Ao final, a decisão de continuar, ajustar ou encerrar sai dos números.",
  medir:["Seguidores e alcance, semana a semana","Engajamento: curtidas, comentários, compartilhamentos e salvamentos","Visualizações e quanto do vídeo as pessoas assistem","Cliques nos links de ingresso e da loja","Ingressos e produtos vendidos pelo link ou pelo cupom do canal","Novos sócios-torcedores que chegaram pelo canal","Avaliação da Presidência e dos Conselhos sobre a exposição do clube no canal"]
};
const LEGADO = {
  intro:"O São Paulo já mostrou o que uma gestão organizada entrega. Na gestão de Marcelo Figueiredo Portugal Gouvêa, de 2002 a 2006, o clube conquistou a Copa Libertadores e o Mundial de 2005. [26] Muito do que funciona hoje também vem do trabalho de quem passou pelo clube, e o plano parte disso.",
  itens:[
    {t:"Cotia", d:"Uma das bases mais respeitadas do país, que segue formando atletas para o time principal."},
    {t:"O Morumbi", d:"Um estádio que virou plataforma de shows e eventos, com o contrato da Live Nation renovado até 2031."},
    {t:"Integridade", d:"O Programa de Integridade Tricolor já define regras para contratos, fornecedores e conflitos de interesse."},
    {t:"Varejo e torcedor", d:"As 22 lojas SAO, o futebol feminino campeão brasileiro em 2026 e o acordo com a Ticketmaster são bases já montadas."}
  ]
};
const INCLUSAO = [
  {t:"Preço do ingresso", d:"Definido pelo Marketing com os parceiros, como a Ticketmaster. Faixas de preço por setor e por jogo, com setores de entrada, ajudam a encher o estádio, e estádio cheio também vende mais em bares e lojas."},
  {t:"Acessibilidade", d:"Rotas, assentos e atendimento para pessoas com deficiência e mobilidade reduzida, com informação clara no site e no ingresso. O primeiro passo é conferir, com Infraestrutura, o que já existe e o que falta."},
  {t:"Torcedor de baixa renda", d:"Setores e planos de entrada, além da meia-entrada prevista em lei, e ações com escolas e projetos sociais. Medir o público por faixa de preço mostra se o estádio continua aberto a todos."}
];
const AVISO_NUM = "Os números desta seção vêm de fontes públicas (imprensa e sites), e não do balanço interno do clube. Precisam ser validados com Finanças e ajustados aos dados reais assim que houver acesso a eles.";
const LGPD_TXT = "Dados do torcedor, só com consentimento: base única e CRM conforme a LGPD, sem venda de dados a terceiros e sem uso para apostas.";
