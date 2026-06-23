import { Rocket, Newspaper, Handshake } from "lucide-react";
import type { NewsletterData } from "@/newsletter/types";
import heroBg from "@/assets/hero-bg.jpg";
import cofcoAudio from "@/assets/audio_cofco.mp4";
import bbzImg from "@/assets/bbz.jpeg";
import estrellaImg from "@/assets/estrella_galicia.jpg";
import bmpImg from "@/assets/bmp.jpeg";
import nxtImg from "@/assets/nxt.jpeg";
import postosAzulVideo from "@/assets/postos_azul.mp4";
import cofcoImg1 from "@/assets/cofco 1.jpeg";
import cofcoImg2 from "@/assets/cofco 2.jpeg";

export const edicao1: NewsletterData = {
  editionBadge: "Edição #01 — 21.MAI.2026",
  heroBackground: heroBg,
  heroTagline: "A newsletter semanal de quem está construindo o futuro da automação",
  heroTaglineBadge: "(BETA)",
  heroDescription:
    "Mais uma semana intensa e temos muito a contar. Enquanto o mercado fala em transformação digital, aqui dentro a gente faz acontecer. Esta edição traz em primeira mão tudo o que moveu a Roboteasy nos últimos dias: novidades que chegaram, projetos que saíram do papel, visitas que abriram portas e clientes que escolheram caminhar com a gente. Isso é o AMEI na prática: alta performance construída no dia a dia, por cada um de vocês. Vem com a gente. Tem muita coisa boa nessa edição. 👇",
  heroStats: [
    { v: "01 projeto legado entregue", l: "", icon: Rocket },
    { v: "04", l: "menções na mídia", icon: Newspaper },
    { v: "06", l: "Projetos atuais entregues", icon: Rocket },
    { v: "01", l: "novo cliente", icon: Handshake },
  ],
  marqueeItems: [
    "// visita BMP",
    "// PODCAST NXT",
    "// entrega projeto SAUR",
    "// contrato Postos Azul assinado",
    "// visita a cofco",
  ],
  featuredVisit: {
    subtitle: "MAIO · São Paulo",
    name: "COFCO",
    description:
      "A COFCO nos escolheu como fornecedor oficial de automação e essa conquista é nossa. Maior cliente da Roboteasy e uma multinacional de peso, a COFCO reconheceu o que o nosso time entrega todos os dias. Parabéns time!!",
    location: "São Paulo",
    audioSrc: cofcoAudio,
    images: [
      { src: cofcoImg1, alt: "COFCO visita 1" },
      { src: cofcoImg2, alt: "COFCO visita 2" },
    ],
  },
  visitCards: [
    {
      name: "BBZ",
      month: "MAIO",
      desc: "Presença que faz diferença: visita que reconectou, realinhou e garantiu a continuidade de quem escolheu caminhar com a gente.",
      loc: "São Paulo",
      image: bbzImg,
    },
    {
      name: "Estrella Galicia",
      month: "MAIO",
      desc: "Com a Estrella Galicia é assim: bom relacionamento que só melhora. A visita desta semana foi mais um encontro de quem já se entende bem e segue construindo junto. 🍺",
      loc: "São Paulo",
      image: estrellaImg,
    },
    {
      name: "BMP",
      month: "MAIO",
      desc: "A Roboteasy esteve na BMP e o clima é dos melhores. Visita de relacionamento que aqueceu o terreno para uma nova venda. O próximo capítulo dessa parceria está chegando. 🔥",
      loc: "São Paulo",
      image: bmpImg,
    },
  ],
  featuredArticle: {
    image: nxtImg,
    badge: "Destaque",
    kicker: "PODCAST NXT - MAIO",
    title:
      '"O que diferencia empresas que falam de tecnologia das que realmente transformam suas operações?"',
    description:
      "Daniel esteve no NXT Podcast para uma conversa sem rodeios sobre IA, liderança e transformação real nas empresas. No papo, ele trouxe sua visão sobre os impactos da inteligência artificial nas relações, no trabalho e na tomada de decisão e sobre os desafios de equilibrar automação, cultura e autonomia humana em um mercado cada vez mais acelerado. Um episódio que representa muito do que a Roboteasy acredita e pratica todos os dias. Em breve no ar. Fiquem ligados. 👀",
  },
  pressArticles: [
    {
      src: "STARTEN.TECH",
      title: "IA sem controle: uso descentralizado nas empresas começa a gerar riscos operacionais",
      date: "14.MAI",
      url: "https://starten.tech/2026/05/14/ia-sem-controle-uso-descentralizado-nas-empresas-comeca-a-gerar-riscos-operacionais/",
    },
    {
      src: "SEGS",
      title: "Por que a automação falha? Prioridades erradas travam o potencial nas empresas",
      date: "04.MAI",
      url: "https://www.segs.com.br/seguros/446262-por-que-a-automacao-falha-prioridades-erradas-travam-o-potencial-nas-empresas",
    },
  ],
  mediaStats: [
    { v: "4", l: "publicações em veículos diferentes" },
    { v: "2", l: "artigos publicados em maio" },
    { v: "1", l: "podcast" },
  ],
  deliveries: [
    { client: "Blumenau", gp: "Paulo", scope: "Melhorias Robôs — Risco de Churn" },
    { client: "Grupo Mendes", gp: "Paulo Sezerino", scope: "Melhorias Robôs — Risco de Churn" },
    { client: "Ascensus", gp: "Roberta Takeda", scope: "Conferência dos Pagamentos Diários" },
    { client: "Postos M7", gp: "Marco Coelho", scope: "Robô Conciliação de Cartão" },
    {
      client: "Sicoob Engecred",
      gp: "Roberta Takeda",
      scope: "R3 — Cadastro Controles Internos — Fase 2 — Etapas 3, 4, 7 e 8",
    },
    { client: "Cooperativa Agrária", gp: "Paulo Sezerino", scope: "Treinamento 34 horas" },
  ],
  newClient: {
    kicker: "Novo cliente",
    name: "Postos Azul",
    description:
      "Postos Azul é o mais novo cliente da Roboteasy. 🎉 O case da BMP foi determinante na decisão, prova de que bom trabalho fala por si só. Parabéns ao time comercial e em especial ao Adriano pelo fechamento. 🚀",
    videoSrc: postosAzulVideo,
  },
  marketingNote:
    "Essa edição é um beta, criamos essa newsletter para contar, de dentro para dentro, tudo que move a Roboteasy semana a semana. Se fizer sentido pra vocês, ela vira rotina. Então nos conta: curtiu o formato? Tem algo que queria ver aqui? A newsletter é de todo o time e a continuidade dela também depende de vocês. 💚",
};
