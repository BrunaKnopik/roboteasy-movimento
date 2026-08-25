import { Rocket, Newspaper, Users, Sparkles } from "lucide-react";
import type { NewsletterData } from "@/newsletter/types";
import visitaDonaHelenaImg from "@/assets/visitadonahelena.png";
import visitaValoremImg from "@/assets/visitavalorem.png";
import eventoRSImg from "@/assets/eventoRS.jpg";
import eventoRS1Img from "@/assets/eventoRS1.jpg";
import eventoRS2Img from "@/assets/eventoRS2.jpg";
import eventoRS3Img from "@/assets/eventoRS3.jpg";
import caxiasDoSulImg from "@/assets/Roboteasy_CaxiasDoSul-140.jpg";
import eventoImg from "@/assets/evento.jpg";
import gamificacao2Img from "@/assets/gamificacao2.png";
import interform26Img from "@/assets/interform26.png";
import novatoPamelaImg from "@/assets/QUEM_SOU_EU_PAMELA.jpeg";
import novatoLucasImg from "@/assets/QUEM_SOU_EU_LUCASPIMENTEL.jpeg";
import novatoJeffersonImg from "@/assets/QUEM_SOU_EU_JEFFERSON.png";
import novatoGabrielImg from "@/assets/QUEM_SOU_EU_GABRIELMAIA.png";
import novatoEvelynImg from "@/assets/QUEM_SOU_EU_EVELYN.jpeg";
import novatoElaineImg from "@/assets/QUEM_SOU_EU_ELAINE.png";
import nexusBannerImg from "@/assets/BANNER.png";

export const edicao3: NewsletterData = {
  editionBadge: "Edição #03 — 25.AGO.2026",
  heroTagline: "A newsletter mensal de quem está construindo o futuro da automação",
  heroDescription:
    "A inovação não acontece de uma vez. Ela acontece em cada conversa com um cliente, em cada projeto entregue, em cada parceria construída e em cada nova ideia que ganha espaço dentro da Roboteasy.\n\nNas últimas semanas, seguimos acelerando esse movimento. Foram novas entregas, projetos que entraram em operação, participações na mídia e iniciativas que fortalecem nossa cultura e mostram que seguimos evoluindo todos os dias.\n\nChegou a hora de reunir tudo isso em mais uma edição da Roboteasy em Movimento.",
  heroStats: [
    { v: "3", l: "projetos entregues", icon: Rocket },
    { v: "Diversas", l: "menções na mídia", icon: Newspaper },
    { v: "2", l: "visitas realizadas", icon: Users },
    { v: "6", l: "novos projetos iniciados", icon: Sparkles },
  ],
  marqueeItems: [],
  topicItems: [
    { label: "De Olho no Cliente",              href: "#visitas"            },
    { label: "Roboteasy nas Manchetes",         href: "#midia"              },
    { label: "Projetos no ar",                  href: "#entregas"          },
    { label: "Novos projetos em movimento",     href: "#projetos-iniciados" },
    { label: "Novos Clientes",                  href: "#clientes"          },
    { label: "Mural Roboteasy",                 href: "#mural"             },
    { label: "Chegou e Já é da Casa",           href: "#bemvindos"         },
    { label: "Campanhas em Movimento",          href: "#campanhas"         },
    { label: "Eventos",                         href: "#evento"            },
  ],
  visitCards: [],
  testimonials: [
    {
      tags: ["+ tempo para o estratégico", "+ valor para o negócio"],
      quote:
        "Desde que adotamos a Roboteasy como parceira na automação de nossos processos, temos liberado tempo precioso do nosso time para concentrar energia nas questões mais complexas e estratégicas do negócio.",
      authorName: "Domingos Roberto Júnior",
      authorRole: "Sócio-fundador da Aditiva",
      closing:
        "Receber um feedback como esse reforça o propósito do nosso trabalho: usar a automação para liberar tempo, gerar eficiência e permitir que nossos clientes foquem no que realmente importa para o negócio.\n\nParabéns, time! 💚",
    },
    {
      tags: ["+ parceria", "+ continuidade para a operação"],
      quote:
        "O que mais valorizamos é a postura da equipe. Mesmo quando enfrentamos problemas ou instabilidades do nosso ERP, eles estão sempre ao nosso lado para encontrar uma solução. Essa parceria e comprometimento fazem toda a diferença.",
      authorName: "Felipe Lino",
      authorRole: "Especialista em Inteligência de Dados da 3tentos",
      closing:
        "Esse reconhecimento mostra que nosso trabalho vai além da tecnologia. Estar presente nos desafios do cliente e garantir a continuidade da operação é o que fortalece parcerias de longo prazo.\n\nParabéns, time! 💚",
    },
    {
      tags: ["+ autonomia", "+ parceria para evoluir"],
      quote:
        "É uma parceria bem positiva, pois não é mecânica e robotizada, é uma pessoa que tem atenção com a nossa conta.",
      authorName: "Leandro Alves Ferreira",
      authorRole: "Gestor de TI da Bebecê Calçados",
      closing:
        "Receber um feedback como esse mostra que o nosso trabalho vai muito além da tecnologia. Construir uma parceria próxima, entender as necessidades do cliente e estar disponível quando ele precisa também faz parte do resultado que entregamos.\n\nParabéns, time!",
    },
    {
      tags: ["+ eficiência", "+ agilidade para acompanhar a operação"],
      quote:
        "O pessoal dá um suporte muito próximo. A resposta da equipe é muito rápida e ajuda muito a gente, pois trabalhamos em um cenário volátil, que é o mercado varejista, em que precisamos agir muito rápido.",
      authorName: "Gabriel Nolasco",
      authorRole: "Analista de BPMS do Grupo Carbel",
      closing:
        "Receber um feedback como esse mostra que nosso trabalho vai além da tecnologia. Em uma operação que muda constantemente, estar próximo, responder rápido e ajudar o cliente a seguir em frente também faz parte da parceria que construímos.\n\nParabéns, time!",
    },
  ],
  galleryBlocks: [
    {
      title: "Visitas de clientes",
      description:
        "Seguimos fortalecendo a proximidade com nossos clientes. Nas últimas semanas, recebemos a Valorem e o Hospital Dona Helena em nossa sede para momentos de troca, alinhamento e relacionamento.\n\nMais do que estar perto, esses encontros ajudam a fortalecer a comunicação, entender melhor os desafios de cada operação e construir juntos os próximos passos.",
      images: [
        { src: visitaDonaHelenaImg, alt: "Visita do Hospital Dona Helena à Roboteasy" },
        { src: visitaValoremImg, alt: "Visita da Valorem à Roboteasy" },
      ],
      imageAspect: "4/3",
    },
    {
      title: "Eventos no RS",
      description:
        "Também estivemos mais próximos do mercado em duas noites especiais com CIOs e lideranças de tecnologia, em Porto Alegre e Caxias do Sul.\n\nOs encontros foram uma oportunidade para ouvir de perto os desafios das empresas, trocar experiências e entender melhor as demandas que estão movimentando o mercado.\n\nEstar próximo dessas conversas nos ajuda a acompanhar as transformações do setor e seguir evoluindo nossas soluções de forma cada vez mais conectada às necessidades dos clientes.",
      images: [
        { src: eventoImg, alt: "Evento com CIOs e lideranças de tecnologia" },
        { src: eventoRSImg, alt: "Evento com CIOs e lideranças de tecnologia" },
        { src: eventoRS1Img, alt: "Evento com CIOs e lideranças de tecnologia" },
        { src: eventoRS2Img, alt: "Evento com CIOs e lideranças de tecnologia" },
        { src: eventoRS3Img, alt: "Evento com CIOs e lideranças de tecnologia" },
        { src: caxiasDoSulImg, alt: "Evento em Caxias do Sul" },
      ],
      imageAspect: "3/2",
    },
  ],
  pressArticles: [
    {
      src: "Interform 26",
      title:
        'Daniel Torres será palestrante no Interform 26\n"Da automação à decisão: o próximo salto da operação industrial"',
      date: "16/09 · 13h30",
      image: interform26Img,
    },
    {
      src: "SEGS",
      title:
        "Conteúdo sobre Shadow AI e os riscos do uso não autorizado de inteligência artificial nas empresas\nganha espaço na SEGS",
      date: "08.AGO.2026",
      url: "https://inforchannel.com.br/2026/08/08/shadow-ai-cresce-nas-empresas-e-expoe-dados-sem-que-o-ti-perceba/",
    },
    {
      src: "De Olho na Ilha",
      title:
        "Pressão por escala leva indústrias\na automatizar rotinas próximas da receita",
      date: "14.AGO.2026",
      url: "https://www.deolhonailha.com.br/florianopolis/noticias/pressao-por-escala-leva-industrias-a-automatizar-rotinas-proximas-da-receita/",
    },
  ],
  mediaStats: [],
  deliveriesIntro:
    "Seguimos colocando novos projetos em operação e concluindo entregas importantes para nossos clientes. Confira os principais movimentos de julho e agosto:",
  deliveries: [
    { client: "MRN",               scope: "Melhorias RPA Borderô — chamado 18856",    month: "Julho/2026",  status: "go-live"      },
    { client: "Cooperativa Agrária",scope: "Análise de crédito",                       month: "Julho/2026",  status: "go-live"      },
    { client: "Cajuína",           scope: "Melhorias robô de Extrato Itaú e Bradesco", month: "Julho/2026",  status: "go-live"      },
    { client: "Bravo",             scope: "RPA Entrada e Saída (Parcial) NF",          month: "Julho/2026",  status: "go-live"      },
    { client: "COFCO",             scope: "RPA SAP Trânsito",                          month: "Julho/2026",  status: "encerramento" },
    { client: "Bravo",             scope: "Treinamento",                               month: "Julho/2026",  status: "encerramento" },
    { client: "Cajuína",           scope: "Melhorias robô de Extrato Itaú e Bradesco", month: "Julho/2026",  status: "encerramento" },
    { client: "Ibemapar",          scope: "Pacote de horas — Geração NF",              month: "Agosto/2026", status: "go-live"      },
    { client: "Cooperativa Univale",scope: "Robô troca notas",                         month: "Agosto/2026", status: "go-live"      },
    { client: "Britânia",          scope: "Melhorias Robô Comprador",                  month: "Agosto/2026", status: "go-live"      },
    { client: "Minuano",           scope: "Robô DDA e Conciliação",                    month: "Agosto/2026", status: "go-live"      },
    { client: "Borrachas Vipal S.A.",scope: "Robô Consulta NCM",                       month: "Agosto/2026", status: "go-live"      },
  ],
  deliveriesClosing:
    "Um agradecimento especial aos times de Serviços, Projetos, CS e a todos que participaram dessas entregas. Cada novo projeto que entra em operação representa mais um passo na construção de resultados para nossos clientes. 💚",
  projetosIniciadosIntro:
    "Enquanto novas soluções entram em operação, outros projetos começam a ganhar forma. Confira as iniciativas iniciadas neste período:",
  projetosIniciados: [
    { client: "MRN",     project: "Controle e Aprovação de Parâmetros Borderô" },
    { client: "DVG",     project: "Melhorias R1, R2 e R5"                      },
    { client: "MRN",     project: "Melhoria Borderô"                          },
    { client: "Valorem", project: "Autenticidade de Nota Fiscal"              },
    { client: "Vipal",   project: "NCM"                                       },
    { client: "Cajuína", project: "Melhoria RPAs Extrato Itaú e Bradesco"     },
  ],
  newClients: [
    { name: "Rede de postos Daminelli" },
    { name: "Schultz Compressores" },
    { name: "Hospital Dona Helena" },
    { name: "Live! Roupas esportivas" },
  ],
  newClientsClosing: "Sejam muito bem-vindos! 💚",
  renewals: ["HT4 Tecnologia", "Monte Rodovias", "AMC Textil", "Rede de Postos M7", "Branco Motores"],
  renewalsClosing: "Que essa parceria continue gerando resultados construídos juntos. 🤝",
  mural: {
    intro:
      "Porque nem toda novidade vira case, mas toda novidade importa. Aqui é o espaço para compartilhar o que está acontecendo dentro da Roboteasy e construindo o nosso futuro.",
    items: [
      {
        badge: "📅 7 anos de Roboteasy",
        title: "7 anos de Roboteasy",
        description:
          "Queremos aproveitar para agradecer novamente por todos que constroem o futuro da automação com a gente há 7 anos. Que venham os próximos capítulos dessa história!\n\nRumo ao topo!",
        videoUrl: "https://www.youtube.com/embed/8M8s8uYjlq4",
      },
      {
        badge: "🎤 EasyTalk",
        title: "EasyTalk veio com novidades",
        description:
          "Nosso último EasyTalk foi um momento para compartilhar as novidades que estão chegando no segundo semestre.\n\nMais uma oportunidade para fortalecer nossa cultura e alinhar os próximos passos da empresa.",
      },
      {
        badge: "📅 Gamificação",
        title: "Gamificação na sustentação",
        description:
          "A Sustentação ganhou uma nova dinâmica! Criada pelo Felipe, a Guilda transforma os chamados em uma jornada de desafios, com XP e ouro para cada resolução, além de metas e premiações em equipe.\n\nMais uma forma de tornar a rotina mais dinâmica e incentivar a colaboração. 🏆",
        images: [gamificacao2Img],
      },
      {
        badge: "💡 Inovação",
        title: "Dia D de inovação",
        description:
          "Nosso último Dia D mostrou, na prática, como a inovação faz parte da rotina da Roboteasy.\n\nO time conheceu iniciativas como o Portal do Parceiro, o novo Agapys e o Gerenciador de Sustentação, projetos que reforçam nossa busca constante por evolução.\n\nMais do que apresentar novidades, foi um momento para mostrar como seguimos construindo juntos o futuro da empresa. 🚀",
      },
      {
        badge: "⏰ Agapys Time",
        title: "Agapys Time está de cara nova!",
        description:
          "O Agapys Time evoluiu e ficou ainda mais completo para facilitar a rotina do nosso time.\n\nA plataforma agora reúne uma Central do Colaborador com funcionalidades como apontamento de horas, reserva de salas, relatórios, consulta de equipamentos, gestão de ausências e muito mais.\n\nE essa é apenas uma das novidades. Em breve, a plataforma ganhará uma nova identidade. Fique de olho: o novo nome será revelado em breve! 👀",
      },
      {
        badge: "📅 Onboarding",
        title: "Novo formato de onboarding",
        description:
          "A integração de novos colaboradores ganhou um novo formato. Agora, os onboardings acontecem em datas fixas, duas vezes por mês, tornando a experiência mais organizada, eficiente e acolhedora desde o primeiro dia.",
      },
      {
        badge: "📹 Câmeras abertas",
        title: "Câmeras abertas fazem a diferença",
        description:
          "Sempre que possível, participe das reuniões com a câmera ligada. Esse pequeno hábito fortalece a comunicação, aproxima as pessoas e contribui para conversas mais colaborativas e produtivas.\n\nEm breve, compartilharemos novas dicas inspiradas no nosso Material de Boas Práticas.",
      },
      {
        badge: "🔔 Comunicados",
        title: "Não perca nenhum comunicado",
        description:
          "Favorite o grupo de Comunicados no Teams e ative as notificações. Assim, você acompanha em primeira mão todas as novidades, campanhas e informações importantes da Roboteasy.",
      },
      {
        badge: "🤝 Comercial",
        title: "Um reforço estratégico no Comercial",
        description:
          "Nos últimos meses, o Daniel vem atuando também como Head Comercial interino.\n\nEssa decisão faz parte de um movimento estratégico da Roboteasy para apoiar a evolução da área, acompanhar de perto as iniciativas comerciais e contribuir para a construção dos próximos passos do negócio.\n\nMas é importante dizer para todos que essa proximidade maior com o Comercial acontece em função desse momento específico da empresa.\n\nComo CEO, o Daniel segue atuando de forma integrada com todas as áreas, apoiando equipes, acompanhando projetos e contribuindo para o desenvolvimento da Roboteasy como um todo.",
      },
    ],
  },
  bemVindos:
    "Novos talentos chegaram para fortalecer o nosso time e contribuir com diferentes experiências e perspectivas.\n\nSejam muito bem-vindos! Esperamos que esta seja uma jornada de muito aprendizado, crescimento e conquistas.",
  bemVindosImages: [
    { src: novatoPamelaImg, name: "Pamela" },
    { src: novatoLucasImg, name: "Lucas Pimentel" },
    { src: novatoJeffersonImg, name: "Jefferson" },
    { src: novatoGabrielImg, name: "Gabriel Maia" },
    { src: novatoEvelynImg, name: "Evelyn" },
    { src: novatoElaineImg, name: "Elaine" },
  ],
  campanhas: {
    campaigns: [
      {
        emoji: "🚀",
        title: "Lançamento Nexus",
        image: nexusBannerImg,
        description:
          "A nova geração da orquestração Roboteasy está chegando.\n\nCriar agentes inteligentes foi apenas o começo. Agora é hora de descobrir onde a automação passa a agir.",
      },
    ],
  },
  eventos: [
    { emoji: "📅", title: "Dia D", details: "27/08" },
    { emoji: "🚀", title: "Lançamento Nexus (nova geração do Orquestrador)", details: "15/10" },
  ],
  marketingNote:
    "O Marketing organiza, escreve e conecta as histórias, mas elas começam em cada área, em cada projeto entregue, em cada cliente atendido e em cada novidade que movimenta a Roboteasy.\n\nSe aconteceu algo no seu time que merece aparecer na próxima edição, compartilhe com a gente.\n\nA Roboteasy em Movimento é feita por quem faz a Roboteasy acontecer todos os dias. 💚",
};
