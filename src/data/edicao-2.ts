import { Rocket, Newspaper, Handshake } from "lucide-react";
import type { NewsletterData } from "@/newsletter/types";
import heroBg from "@/assets/hero-bg.jpg";
import visita1Img from "@/assets/visita 1.jpg";
import visita2Img from "@/assets/visita 2.jpeg";
import depoimentoImg from "@/assets/depoimento .png";
import culturaImg from "@/assets/cultura.png";
import academiaImg from "@/assets/academia.png";
import novatosImg from "@/assets/novatos.png";

// TODO: substituir todos os valores abaixo com o conteúdo da Edição #02

export const edicao2: NewsletterData = {
  editionBadge: "Edição #02 — 23.JUN.2026",
  heroBackground: heroBg,
  heroTagline: "A newsletter mensal de quem está construindo o futuro da automação",
  heroDescription:
    "Os bastidores ficaram parados por algumas semanas. Mas a Roboteasy, não.\nEnquanto a rotina seguia o seu ritmo, muita coisa estava sendo construída por aqui: entregas, conquistas, movimentos que mereciam estar no palco e não só nos bastidores. Chegou a hora de trazer tudo isso à luz.\nEssa edição reúne o que ficou acontecendo enquanto vocês estavam ocupados fazendo acontecer.",
  heroStats: [
    { v: "6", l: "projetos entregues", icon: Rocket },
    { v: "13", l: "menções na mídia", icon: Newspaper },
    { v: "2", l: "visitas realizadas", icon: Rocket },
    { v: "5", l: "novos projetos iniciados", icon: Handshake },
  ],
  marqueeItems: [],
  topicItems: [
    { label: "De Olho no Cliente",        href: "#visitas"   },
    { label: "Roboteasy nas Manchetes",   href: "#midia"     },
    { label: "Projetos no ar",            href: "#entregas"  },
    { label: "Novos Clientes",            href: "#clientes"  },
    { label: "Parceiros Roboteasy",       href: "#parcerias" },
    { label: "Mural Roboteasy",           href: "#mural"     },
    { label: "Chegou e Já é da Casa",     href: "#bemvindos" },
  ],
  visitCards: [
    {
      name: "Grupo HT4",
      month: "JUNHO",
      desc: "Relacionamento que se constrói visita após visita. O time comercial esteve no Grupo HT4 para reforçar uma parceria que já é sólida e seguir somando. 🤝",
      image: visita1Img,
    },
    {
      name: "Bebece",
      month: "JUNHO",
      desc: "Presença que faz diferença. Mais uma visita de relacionamento, dessa vez na Bebece, reforçando que cliente bem cuidado é cliente que permanece. 🤝",
      image: visita2Img,
    },
    {
      name: "Ascensus",
      month: "JUNHO",
      desc: "O Altair, da Ascensus, foi ao LinkedIn falar bem da parceria com a Roboteasy, sem a gente pedir. Isso vale muito! 💚 Comenta e curte o post para impulsionar ainda mais esse reconhecimento e mostrar a força do nosso trabalho para mais pessoas.",
      image: depoimentoImg,
      url: "https://www.linkedin.com/posts/altairizidoro_inovaaexaeto-robotizaaexaeto-rpa-share-7440427482798923776-ZTmO/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAC-O9CgB0H62XmXlReVLSoouw4_1msqpc2g",
      urlLabel: "Curtir e comentar no LinkedIn",
    },
  ],
  featuredArticle: {
    videoUrl: "https://www.youtube.com/embed/6UFehzdI6gc",
    badge: "Podcast",
    kicker: "NXT PODCAST",
    title: "Daniel no NXT Podcast",
    description:
      "🎙️ \"O futuro do trabalho não é menos humano. É menos repetitivo.\"\nA conversa já está disponível e traz um Daniel direto ao ponto sobre o papel da IA e da automação no trabalho das pessoas. Entre os destaques, ele comenta que \"a cabeça humana é algo ainda indecifrável\" e usa isso para falar sobre os limites e as possibilidades reais da tecnologia hoje.\nVale o play. 🎧",
    url: "https://www.youtube.com/watch?v=6UFehzdI6gc&list=PLnEjq-A0vrMGwsByAyTn-fpEIJH13tWpM&index=1",
  },
  pressArticles: [
    {
      src: "Gazeta da Semana",
      title: "Empresas de tecnologia abrem 191 vagas focadas em IA — e o mercado de automação segue em expansão.",
      date: "JUN 2026",
      url: "https://gazetadasemana.com.br/noticia/285442/empresas-de-tecnologia-ofertam-191-vagas-focadas-em-ia",
    },
    {
      src: "SEGS",
      title: "O movimento de contratação em IA chega aos setores de seguros e finanças: 191 vagas abertas.",
      date: "JUN 2026",
      url: "https://www.segs.com.br/mais/vagas/449231-empresas-de-tecnologia-ofertam-191-vagas-focadas-em-ia",
    },
    {
      src: "Starten.tech",
      title: "Automação avança no financeiro e transforma operações antes dependentes de planilhas.",
      date: "18.JUN.2026",
      url: "https://starten.tech/2026/06/18/automacao-avanca-no-financeiro-e-transforma-operacoes-antes-dependentes-de-planilhas/",
    },
    {
      src: "+ 11 veículos",
      title: "A notícia sobre as 191 vagas em IA repercutiu em outros 11 veículos de comunicação.",
      date: "JUN 2026",
    },
  ],
  mediaStats: [],
  deliveriesIntro:
    "Mais um mês de entregas concluídas com sucesso. Em junho, fechamos seis projetos, cada um com sua complexidade e sua importância para o cliente que confiou na Roboteasy:",
  deliveries: [
    { client: "Cocari",      scope: "Apoio cliente (Saldo SAAS)",                              gp: "Karine Maçaneiro" },
    { client: "Geribá",      scope: "Mentoria Excel — Contabilidade",                          gp: "Roberta Takeda"   },
    { client: "Agro Baggio", scope: "Pacote de desenvolvimento (2 Robôs — Financeiro e RH)",   gp: "Premiersoft"      },
    { client: "Cajuína",     scope: "Robô Extrato Bradesco",                                   gp: "Roberta Takeda"   },
    { client: "Valorem",     scope: "API — Processo do Sacado",                                gp: "Marco Coelho"     },
    { client: "COFCO",       scope: "Atuação Emergencial RPAs SAP",                            gp: "Karine Maçaneiro" },
  ],
  deliveriesClosing:
    "Um agradecimento de verdade para quem fez isso acontecer. Cada projeto encerrado é o resultado de um time de Desenvolvimento que constrói com precisão, um PMO que organiza o caos e garante que tudo chegue ao destino certo, e um time de CS que sustenta o relacionamento até o último detalhe. Entregar bem não é acaso, é trabalho de muita gente. Obrigado por fazerem parte disso. 🙏",
  newClients: [
    { name: "Zootec Produtos Agropecuários", segment: "Agroindustria", date: "10/06/2026", responsible: "Adriano Reiniack" },
  ],
  newClientsClosing:
    "Seja muito bem-vinda, Zootec! É uma satisfação receber mais uma empresa que confia no trabalho da Roboteasy. Que essa parceria traga muitos resultados e que a gente possa construir coisas incríveis juntos. 🤝💚",
  partnersIntro:
    "Crescer sozinho não está no nosso radar. 2026 está sendo um ano de fortalecer o ecossistema de parceiros que caminham com a Roboteasy, ampliando alcance, gerando novas oportunidades e construindo negócio em conjunto.",
  partners: [
    { name: "Conecta Consultoria",            type: "Finder",          engagement: "Recorrente"   },
    { name: "Createc Solutions",              type: "Distribuidor",    engagement: "Estratégico"  },
    { name: "DLR IA",                         type: "Finder",          engagement: "Oportunístico"},
    { name: "SBMTEC",                         type: "Canal de Vendas", engagement: "Recorrente"   },
    { name: "Sysdata",                        type: "Finder",          engagement: "Recorrente"   },
    { name: "Tecnuv Sistemas",                type: "Finder",          engagement: "Estratégico"  },
    { name: "Tecvita",                        type: "Canal de Vendas", engagement: "Oportunístico"},
    { name: "Uno Chapecó",                    type: "Canal de Vendas", engagement: "Oportunístico"},
    { name: "Way Amadeus Consultoria em Tec.",type: "Finder",          engagement: "Recorrente"   },
  ],
  partnersClosing:
    "Cada parceria representa confiança em construção, e juntos estamos escalando o que a Roboteasy entrega para o mercado. 🚀",
  mural: {
    intro: "Porque nem toda novidade vira case, mas toda novidade importa. Aqui é o espaço para contar o que está mudando, chegando ou melhorando por dentro da Roboteasy.",
    items: [
      {
        badge: "🆕 Nova página no ar",
        title: "Cultura, no Robotverso",
        description: "A nossa intranet ganhou uma nova página dedicada à Cultura Roboteasy. Lá você encontra tudo sobre o AMEI, os valores PREC, os rituais que fazem a gente ser quem é e muito mais sobre o que nos move no dia a dia.",
        image: culturaImg,
        url: "https://agapys365.sharepoint.com/sites/Robotverso/SitePages/Cultura(1).aspx",
        urlLabel: "Acessar a página de Cultura no Robotverso",
      },
      {
        badge: "🎓 Novo",
        title: "Academia Roboteasy chegou para o time interno",
        description: "A nova Academia Roboteasy já está no ar e representa um investimento direto no crescimento de cada pessoa do time.\n\nJá estão disponíveis duas trilhas pensadas para o momento de cada um: a Trilha de Bem-Estar no Trabalho, liberada para todo o time, com conteúdo para cuidar de quem cuida da Roboteasy todos os dias. E a Trilha Jornada de Liderança, disponível para os líderes, construída para fortalecer quem conduz pessoas e resultados na empresa.\n\nE o desenvolvimento continua: a trilha de Soft Skills chega em breve para todos.\n\nA expansão também é parte do plano. No início de julho, a Academia abre as portas para clientes e parceiros, levando conhecimento Roboteasy para além dos nossos muros. O curso sobre o Genesis já está sendo gravado pelo Rafa e promete ser um divisor de águas para quem quer dominar a nova geração da nossa automação.\n\nInvestir em conhecimento é investir no que a Roboteasy tem de melhor: as pessoas. 📚\n\nObservação: todos já receberam o acesso por e-mail. Em caso de dificuldade para entrar, é só chamar a Bruna do Marketing.",
        image: academiaImg,
        url: "https://academia.roboteasy.com.br/users/login",
        urlLabel: "Acessar a Academia Roboteasy",
      },
    ],
  },
  marketingNote:
    "Essa newsletter é do time, não só do Marketing. A gente organiza e escreve, mas o conteúdo vem de cada área, de cada entrega, de cada novidade que acontece no dia a dia da Roboteasy.\n\nSe tem algo rolando no seu time que merece espaço aqui, manda para a gente. Pode ser uma entrega, uma visita, uma conquista, uma chegada nova ou até aquela novidade pequena que faz diferença no dia a dia. Quanto mais gente contribui, mais completa essa newsletter fica.\n\nA Roboteasy em Movimento é feita de muitas histórias. Conta a sua. 💚",
  eventos: [
    {
      emoji: "⚽🍺",
      title: "Happy Hour da Copa",
      details: "📍 Local: Sede Roboteasy · 📅 Data: 24/06 · 🕕 Horário: a partir das 18h",
      description: "Copa é pretexto, mas reunir o time é o que importa. Na quarta-feira, a sede vira point para assistir ao jogo juntos, torcer em coro e aproveitar um happy hour com quem faz a Roboteasy acontecer todos os dias. Chega no horário, traz energia e vem fazer parte desse momento. 🎉",
    },
    {
      emoji: "🎉🌽",
      title: "Arraiá Roboteasy 2026",
      details: "🌽🎉 Data: 10/07 · 🕖 Horário: 19h · 📍 Local: ADE Embraco",
      description: "Prepare seu traje caipira e venha curtir uma noite cheia de diversão, comidas típicas, brincadeiras e muita animação com o time Roboteasy! 🤠🌽✨",
      url: "https://form.jotform.com/Roboteasy2026/-arrai-roboteasy-2026-",
      urlLabel: "Confirmar presença",
    },
  ],
  campanhas: {
    intro: "Tem campanha rolando na Roboteasy. E se você ainda não participou, essa é a hora.",
    campaigns: [
      {
        emoji: "💰",
        title: "Indique e Ganhe | Comercial",
        description: "Conhece alguma empresa que precisa de automação inteligente? Indique e seja recompensado pela indicação que virar negócio. Simples assim.",
        url: "https://online.fliphtml5.com/myjkwz/szwi/#p=12",
        urlLabel: "Ver políticas completas do programa",
      },
      {
        emoji: "🙌",
        title: "Indique e Ganhe | Colaboradores",
        description: "Tem alguém no seu network que faria a diferença no time? Indique para vagas abertas e ganhe por isso. Gente boa atrai gente boa.",
        url: "https://online.fliphtml5.com/myjkwz/szwi/#p=12",
        urlLabel: "Ver políticas completas do programa",
      },
      {
        emoji: "♻️",
        title: "Arrecadação de Lixo Eletrônico",
        description: "Aquele carregador, mouse ou celular antigo parado em casa pode ter um destino melhor. A Roboteasy está com uma campanha interna de arrecadação de lixo eletrônico, e cada item entregue é um passo a mais para um descarte consciente. O ponto de coleta fica na sede, em uma caixa disponível para todo o time. Dúvidas? Chamem o time de marketing.",
      },
    ],
  },
  valuesItems: [
    { label: "A.M.E.I" },
    { label: "Alta Performance" },
    { label: "Meritocracia" },
    { label: "Espírito de Equipe" },
    { label: "Inovação Contínua" },
  ],
  bemVindosImage: novatosImg,
  bemVindos:
    "Esse mês, várias pessoas novas chegaram para fazer parte da Roboteasy, em times diferentes e com histórias diferentes. E se tem uma coisa que a gente acredita de verdade é que cultura não se ensina, se vive.\n\nÉ por isso que o AMEI está em cada apresentação, em cada dúvida respondida com paciência e em cada \"pode contar comigo\" que esse time troca todos os dias. Alta Performance, Meritocracia, Espírito de Equipe e Inovação Contínua não são só palavras no nosso vocabulário, são o jeito Roboteasy de receber gente nova.\n\nPara quem está chegando: sejam muito bem-vindos. A casa é de vocês também. 🏠💚",
};
