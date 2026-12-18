import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Apple,
  PlayCircle,
  Mic,
  FileSpreadsheet,
  TrendingUp,
  Store,
  Sprout,
  Users,
  Landmark,
  Wallet,
  MapPin,
  ArrowRight,
} from "lucide-react";

const featureCards = [
  {
    icon: Mic,
    title: "Application comptabilité vocale",
    description:
      "Enregistrez vos ventes et dépenses par saisie vocale en français, anglais, bambara, malinké (adapté aussi au Mali et à la Guinée) et arabe, sans clavier complexe.",
  },
  {
    icon: FileSpreadsheet,
    title: "Bilan OHADA automatique",
    description:
      "Générez un bilan SYSCOHADA conforme en quelques secondes depuis Abidjan ou toute la Côte d'Ivoire, exportable en PDF ou Excel via WhatsApp.",
  },
  {
    icon: TrendingUp,
    title: "Scoring financier & accès au microcrédit",
    description:
      "Transformez votre historique quotidien en score de crédit entrepreneur pour obtenir un microfinancement auprès des IMF partenaires en Côte d'Ivoire.",
  },
];

const targetSections = [
  {
    icon: Store,
    title: "Application pour commerçant & boutiquier",
    description:
      "Suivez vos ventes journalières, vos achats de marchandises, vos stocks et les crédits clients sur téléphone, même sans connexion internet.",
  },
  {
    icon: Sprout,
    title: "Application de gestion pour agriculteur",
    description:
      "Suivez vos dépenses d'intrants, vos récoltes et vos revenus par campagne agricole dans les zones rurales de Côte d'Ivoire et de la sous-région.",
  },
  {
    icon: Landmark,
    title: "Gestion de coopérative agricole",
    description:
      "Centralisez les apports des producteurs, les cotisations des membres et les états financiers conformes OHADA de votre coopérative.",
  },
  {
    icon: Users,
    title: "Logiciel gestion association & GIE",
    description:
      "Pilotez les projets, la trésorerie et la répartition des rôles entre membres pour les associations, ONG et groupements d'intérêt économique.",
  },
  {
    icon: Wallet,
    title: "Application cotisation tontine & épargne",
    description:
      "Automatisez la gestion de tontine, les cycles de cotisations, l'épargne collective et les rappels de paiement entre membres.",
  },
];

const localMarkets = [
  {
    country: "Côte d'Ivoire (Abidjan & régions)",
    focus:
      "Application comptabilité Abidjan, gestion financière PME Côte d'Ivoire et microfinance Côte d'Ivoire entrepreneur dans les 10 régions EDUFI-CI.",
  },
  {
    country: "Mali & Guinée",
    focus:
      "Saisie vocale en bambara et malinké pour les commerçants, agriculteurs, tontines et coopératives agricoles.",
  },
  {
    country: "Sénégal, Burkina Faso & Cameroun",
    focus:
      "Application comptabilité OHADA et bilan SYSCOHADA pour PME, GIE, associations et entrepreneurs en zone UEMOA et CEMAC.",
  },
];

const MicroEntrepreneurCI = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Logiciel de gestion pour micro-entrepreneur Côte d'Ivoire | Moro"
        description="Logiciel de gestion pour micro-entrepreneur Côte d'Ivoire et PME à Abidjan : suivi des ventes et dépenses sur téléphone, application comptabilité vocale (français, bambara, malinké, arabe), bilan OHADA automatique, gestion de tontine et microfinance Côte d'Ivoire entrepreneur."
        keywords="logiciel de gestion pour micro-entrepreneur Côte d'Ivoire, application comptabilité Abidjan, gestion financière PME Côte d'Ivoire, microfinance Côte d'Ivoire entrepreneur, application gestion financière Afrique, bilan OHADA automatique, application comptabilité OHADA, saisie vocale comptabilité, scoring financier, application cotisation tontine, gestion de coopérative agricole application, logiciel gestion association, application pour commerçant, application de gestion pour agriculteur, Sénégal, Mali, Burkina Faso, Cameroun, Guinée"
        canonical="https://www.moro-apps.net/logiciel-gestion-micro-entrepreneur-cote-divoire"
        ogType="website"
      />
      <Header />

      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-primary/5 via-background to-background">
          <div className="container-tight">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <MapPin className="w-3.5 h-3.5" />
                Abidjan &amp; Côte d'Ivoire • Afrique de l'Ouest &amp; Centrale
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                Le{" "}
                <span className="text-gradient font-montserrat font-black">
                  logiciel de gestion pour micro-entrepreneur en Côte d'Ivoire
                </span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground mb-10 leading-relaxed">
                Pilotez votre activité depuis Abidjan ou partout en Côte d'Ivoire : application pour suivre vos ventes et dépenses sur téléphone,{" "}
                <strong className="text-foreground">application comptabilité OHADA</strong> avec saisie vocale,{" "}
                <strong className="text-foreground">scoring financier</strong> et accès au microfinancement pour entrepreneurs et PME.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://apps.apple.com/fr/app/moro/id6569222115"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-foreground text-background px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity font-semibold"
                >
                  <Apple className="w-5 h-5" />
                  Télécharger sur App Store
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.litekev.moro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity font-semibold"
                >
                  <PlayCircle className="w-5 h-5" />
                  Disponible sur Google Play
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Core Differentiators */}
        <section className="section-padding bg-secondary/30">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-4xl font-bold mb-4">
                Comptabilité OHADA, saisie vocale et microcrédit sur téléphone
              </h2>
              <p className="text-muted-foreground">
                Conçu pour répondre concrètement à la gestion financière des micro-entrepreneurs et PME en Côte d'Ivoire.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {featureCards.map((item) => (
                <div
                  key={item.title}
                  className="bg-card border border-border/50 rounded-2xl p-6 shadow-card"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dedicated Targets */}
        <section className="section-padding bg-background">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-4xl font-bold mb-4">
                Une application adaptée à chaque profil d'activité
              </h2>
              <p className="text-muted-foreground">
                Du boutiquier d'Abidjan à la coopérative agricole rurale, chaque métier dispose de ses outils dédiés.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {targetSections.map((target) => (
                <div
                  key={target.title}
                  className="bg-card border border-border/50 rounded-2xl p-6 hover:shadow-card transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <target.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{target.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {target.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Presence */}
        <section className="section-padding bg-muted/30">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-4xl font-bold mb-4">
                Ancré en Côte d'Ivoire, déployé en Afrique francophone
              </h2>
              <p className="text-muted-foreground">
                Moro accompagne les entrepreneurs, PME et groupements à Abidjan, dans tout le pays et sur les marchés d'Afrique de l'Ouest et Centrale.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {localMarkets.map((market) => (
                <div
                  key={market.country}
                  className="bg-card border border-border/50 rounded-2xl p-6"
                >
                  <h3 className="text-lg font-bold text-primary mb-2">
                    {market.country}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {market.focus}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/comptabilite-pme-afrique"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                Découvrir Moro Business (PME &amp; OHADA)
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/edufi"
                className="inline-flex items-center gap-2 border border-border bg-card px-6 py-3 rounded-xl font-semibold hover:bg-muted/50 transition-colors"
              >
                Voir le programme EDUFI-CI
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MicroEntrepreneurCI;
