import { motion } from "framer-motion";
import {
  Wallet,
  Activity,
  Users,
  BrainCircuit,
  BarChart3,
  Network
} from "lucide-react";
import appDashboardMockup from "@/assets/app-features-mockup.webp";

const features = [
  {
    icon: Wallet,
    title: "Saisie vocale & comptabilité vocale",
    description: (
      <>
        Notre <strong className="font-bold text-foreground">application de comptabilité vocale</strong> enregistre ventes, dépenses et reçus (OCR) par note vocale ou texte en <strong className="font-bold text-foreground">français</strong>, <strong className="font-bold text-foreground">anglais</strong>, <strong className="font-bold text-foreground">bambara</strong>, <strong className="font-bold text-foreground">malinké</strong> (Mali, Guinée) et <strong className="font-bold text-foreground">arabe</strong>.
      </>
    ),
  },
  {
    icon: Activity,
    title: "Application comptabilité OHADA",
    description: "Transformez vos opérations quotidiennes en tableau de bord analytique 24h/7 et suivez vos flux financiers pour générer votre bilan SYSCOHADA conforme sans effort.",
  },
  {
    icon: Users,
    title: "Application cotisation & gestion de tontine",
    description: "Gérez vos membres, cycles de cotisations, épargne et caisse commune : une gestion de tontine et de groupement transparente avec droits d'accès délégués.",
  },
  {
    icon: BrainCircuit,
    title: "Scoring financier & score de crédit entrepreneur",
    description: "Notre assistant IA calcule votre scoring financier à partir de vos transactions réelles pour bâtir un score de crédit entrepreneur solide et certifiable.",
  },
  {
    icon: BarChart3,
    title: "Bilan OHADA automatique & SYSCOHADA",
    description: "Générez un bilan OHADA automatique et votre résultat d'exploitation en PDF ou Excel, prêts à être partagés par WhatsApp et acceptés par les partenaires financiers.",
  },
  {
    icon: Network,
    title: "Accès au microfinancement & microcrédit",
    description: "Vous vous demandez comment obtenir un microcrédit ? MoroScore vous connecte directement aux IMF partenaires en Côte d'Ivoire, Sénégal, Mali, Burkina Faso et Cameroun.",
  },
];

import { memo } from 'react';

export const FeaturesSection = memo(() => {
  return (
    <section id="features" className="section-padding bg-secondary/30">
      <div className="container-tight">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary font-semibold mb-4">
            FONCTIONNALITÉS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
            Financez votre projet avec la <br /> <span className="text-primary">méthode 310</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Notre IA optimise votre dossier de financement et vous connecte aux bons investisseurs pour maximiser vos chances de réussite.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_2fr_1fr] gap-8 items-center">
          {/* Left Column: Features 1-3 */}
          <div className="space-y-12">
            {features.slice(0, 3).map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center lg:items-end lg:text-right gap-4 group"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Column: Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto max-w-[500px] lg:max-w-none w-full"
          >
            {/* Glow effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[80%] bg-primary/20 blur-3xl rounded-full -z-10" />

            <div className="relative z-10 p-4">
              <img
                src={appDashboardMockup}
                alt="Interface de l'application Moro"
                loading="lazy"
                decoding="async"
                width="320"
                height="800"
                className="w-full max-w-[320px] mx-auto h-auto transition-transform duration-500 hover:scale-105"
              />
            </div>
          </motion.div>

          {/* Right Column: Features 4-6 */}
          <div className="space-y-12">
            {features.slice(3, 6).map((feature, index) => (
              <motion.div
                key={index + 3}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
                className="flex flex-col items-center text-center lg:items-start lg:text-left gap-4 group"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
