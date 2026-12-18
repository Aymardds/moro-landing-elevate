import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { WhyMoroSection } from "@/components/landing/WhyMoroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { DownloadCTA } from "@/components/landing/DownloadCTA";
import { AudienceSection } from "@/components/landing/AudienceSection";
import { ImpactSection } from "@/components/landing/ImpactSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { TeamSection } from "@/components/landing/TeamSection";
import { TrustSection } from "@/components/landing/TrustSection";
import { MediaSection } from "@/components/landing/MediaSection";
import { NewsSection } from "@/components/landing/NewsSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { CTASection } from "@/components/landing/CTASection";
import { Footer } from "@/components/landing/Footer";
import { SEO } from "@/components/SEO";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Moro — Application gestion financière Afrique & accès au microfinancement"
        description="Application gestion financière Afrique pour entrepreneurs, commerçants, agriculteurs, coopératives agricoles, associations et PME en Côte d'Ivoire (Abidjan), Sénégal, Mali, Burkina Faso, Cameroun et Guinée : comptabilité vocale (français, anglais, bambara, malinké, arabe), bilan OHADA automatique, gestion de tontine et scoring financier."
        keywords="application gestion financière Afrique, bilan OHADA automatique, générer bilan SYSCOHADA, application comptabilité OHADA, saisie vocale comptabilité, application comptabilité vocale, scoring financier, score de crédit entrepreneur, accès au microfinancement, comment obtenir un microcrédit, application cotisation tontine, gestion de tontine, gestion de coopérative agricole application, logiciel gestion association, GIE, application de gestion pour agriculteur, application pour commerçant, boutiquier, application gestion cotisations et épargne, application comptabilité Abidjan, gestion financière PME Côte d'Ivoire, microfinance Côte d'Ivoire entrepreneur, Sénégal, Mali, Burkina Faso, Cameroun, Guinée, comment faire un bilan OHADA simplement, comment tenir la comptabilité de sa coopérative, comment obtenir un financement pour ma PME en Afrique, application pour suivre ses ventes et dépenses sur téléphone, application de gestion gratuite pour entrepreneur africain"
        canonical="https://www.moro-apps.net"
        ogImage="https://www.moro-apps.net/og-moro.jpg"
      />
      <Header />
      <main>
        <HeroSection />
        <WhyMoroSection />
        <FeaturesSection />
        <DownloadCTA />
        <AudienceSection />
        <ImpactSection />
        <PricingSection />
        <TeamSection />
        <TrustSection />
        <MediaSection />
        <NewsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
