import type { NewsletterData } from "./types";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { VisitasSection } from "./components/VisitasSection";
import { MidiaSection } from "./components/MidiaSection";
import { EntregasSection } from "./components/EntregasSection";
import { ProjetosIniciadosSection } from "./components/ProjetosIniciadosSection";
import { ClientesSection } from "./components/ClientesSection";
import { MuralSection } from "./components/MuralSection";
import { TopicsTicker } from "./components/TopicsTicker";
import { BemVindosSection } from "./components/BemVindosSection";
import { CampanhasSection } from "./components/CampanhasSection";
import { EventoSection } from "./components/EventoSection";
import { NovosClientesSection } from "./components/NovosClientesSection";
import { ParceriasSection } from "./components/ParceriasSection";
import { MarketingNote } from "./components/MarketingNote";
import { Footer } from "./components/Footer";

interface Props {
  data: NewsletterData;
}

export function NewsletterLayout({ data }: Props) {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10 grid-bg opacity-40" />
      <div className="pointer-events-none fixed -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/30 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 -z-10 h-[500px] w-[500px] rounded-full bg-brand/40 blur-3xl animate-pulse-glow" />

      <Header />
      {data.topicItems && data.topicItems.length > 0 && <TopicsTicker topics={data.topicItems} />}
      <HeroSection
        editionBadge={data.editionBadge}
        background={data.heroBackground}
        tagline={data.heroTagline}
        taglineBadge={data.heroTaglineBadge}
        description={data.heroDescription}
        stats={data.heroStats}
        marqueeItems={data.marqueeItems}
      />
      <VisitasSection
        featuredVisit={data.featuredVisit}
        visitCards={data.visitCards}
        testimonials={data.testimonials}
        galleryBlocks={data.galleryBlocks}
      />
      <MidiaSection
        featuredArticle={data.featuredArticle}
        pressArticles={data.pressArticles}
        mediaStats={data.mediaStats}
      />
      <EntregasSection deliveries={data.deliveries} introText={data.deliveriesIntro} closingText={data.deliveriesClosing} />
      {data.projetosIniciados && data.projetosIniciados.length > 0 && (
        <ProjetosIniciadosSection projetos={data.projetosIniciados} introText={data.projetosIniciadosIntro} />
      )}
      {data.newClients && data.newClients.length > 0 && (
        <NovosClientesSection
          clients={data.newClients}
          closingText={data.newClientsClosing}
          renewals={data.renewals}
          renewalsClosing={data.renewalsClosing}
        />
      )}
      {data.partners && data.partners.length > 0 && <ParceriasSection partners={data.partners} introText={data.partnersIntro} closingText={data.partnersClosing} />}
      {data.mural && <MuralSection mural={data.mural} />}
      {data.valuesItems && data.valuesItems.length > 0 && <TopicsTicker topics={data.valuesItems} />}
      {data.bemVindos && (
        <BemVindosSection text={data.bemVindos} image={data.bemVindosImage} images={data.bemVindosImages} />
      )}
      {data.campanhas && <CampanhasSection campanhas={data.campanhas} />}
      {data.eventos && data.eventos.length > 0 && <EventoSection eventos={data.eventos} />}
      {data.newClient && <ClientesSection newClient={data.newClient} />}
      {data.marketingNote && (
        <>
          <div className="mx-auto max-w-6xl px-5 py-4">
            <div className="flex items-center gap-4">
              <div className="flex-1 border-t border-border/40" />
              <span className="font-mono text-xs text-accent tracking-widest">◆ &nbsp; ◆ &nbsp; ◆</span>
              <div className="flex-1 border-t border-border/40" />
            </div>
          </div>
          <MarketingNote text={data.marketingNote} />
        </>
      )}
      <Footer />
    </main>
  );
}
