import type { LucideIcon } from "lucide-react";

export interface HeroStat {
  v: string;
  l: string;
  icon: LucideIcon;
}

export interface FeaturedVisitImage {
  src: string;
  alt: string;
}

export interface NovatoData {
  src: string;
  name: string;
}

export interface FeaturedVisitData {
  subtitle: string;
  name: string;
  description: string;
  location?: string;
  audioSrc?: string;
  images: FeaturedVisitImage[];
}

export interface VisitCardData {
  name: string;
  month: string;
  desc: string;
  loc?: string;
  image: string;
  url?: string;
  urlLabel?: string;
}

export interface TestimonialData {
  tags: string[];
  quote: string;
  authorName: string;
  authorRole: string;
  closing: string;
}

export interface GalleryBlockData {
  kicker?: string;
  title: string;
  description: string;
  images: FeaturedVisitImage[];
  imageAspect?: "4/3" | "3/2" | "16/9" | "1/1";
}

export interface FeaturedArticleData {
  image?: string;
  videoUrl?: string;
  badge: string;
  kicker: string;
  title: string;
  description: string;
  url?: string;
}

export interface PressArticleData {
  src: string;
  title: string;
  date: string;
  url?: string;
  mentions?: string[];
  image?: string;
}

export interface DeliveryData {
  client: string;
  gp?: string;
  scope: string;
  month?: string;
  status?: "go-live" | "encerramento";
}

export interface ProjectStartedData {
  client: string;
  project: string;
}

export interface NewClientData {
  kicker: string;
  name: string;
  description: string;
  videoSrc?: string;
  imageSrc?: string;
}

export interface PartnerData {
  name: string;
  type: string;
  engagement: string;
}

export interface NewClientEntryData {
  name: string;
  segment?: string;
  date?: string;
  responsible?: string;
}

export interface MuralItemData {
  badge: string;
  title: string;
  description: string;
  image?: string;
  images?: string[];
  videoUrl?: string;
  url?: string;
  urlLabel?: string;
}

export interface MuralData {
  intro: string;
  items: MuralItemData[];
}

export interface EventoData {
  emoji: string;
  title: string;
  details: string;
  description?: string;
  url?: string;
  urlLabel?: string;
}

export interface CampaignData {
  emoji: string;
  title: string;
  description: string;
  image?: string;
  url?: string;
  urlLabel?: string;
}

export interface CampanhasData {
  intro?: string;
  campaigns: CampaignData[];
}

export interface TopicItem {
  label: string;
  href?: string;
}

export interface NewsletterData {
  editionBadge: string;
  heroBackground?: string;
  heroTagline: string;
  heroTaglineBadge?: string;
  heroDescription: string;
  heroStats: HeroStat[];
  marqueeItems: string[];
  topicItems?: TopicItem[];
  valuesItems?: TopicItem[];
  campanhas?: CampanhasData;
  eventos?: EventoData[];
  featuredVisit?: FeaturedVisitData;
  visitCards: VisitCardData[];
  testimonials?: TestimonialData[];
  galleryBlocks?: GalleryBlockData[];
  featuredArticle?: FeaturedArticleData;
  pressArticles: PressArticleData[];
  mediaStats: Array<{ v: string; l: string }>;
  deliveries: DeliveryData[];
  deliveriesIntro?: string;
  deliveriesClosing?: string;
  projetosIniciados?: ProjectStartedData[];
  projetosIniciadosIntro?: string;
  newClient?: NewClientData;
  newClients?: NewClientEntryData[];
  newClientsClosing?: string;
  renewals?: string[];
  renewalsClosing?: string;
  partners?: PartnerData[];
  partnersIntro?: string;
  partnersClosing?: string;
  mural?: MuralData;
  bemVindos?: string;
  bemVindosImage?: string;
  bemVindosImages?: NovatoData[];
  marketingNote?: string;
}
