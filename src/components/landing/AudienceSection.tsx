import { motion } from "framer-motion";
import audienceImage from "@/assets/impact/impact-6.jpg";

const audiences = [
  {
    emoji: "🏪",
    title: "Commerçants & Boutiquiers",
    description: "L'application pour commerçant et boutiquier : suivez vos ventes, dépenses, stocks et créances clients sur téléphone, même hors-ligne.",
  },
  {
    emoji: "🌾",
    title: "Agriculteurs",
    description: "Une application de gestion pour agriculteur adaptée au terrain (y compris en bambara et malinké) pour suivre campagnes, intrants et récoltes.",
  },
  {
    emoji: "🚜",
    title: "Coopératives agricoles",
    description: "Votre application de gestion de coopérative agricole : centralisez les membres, la production, les apports et les états financiers OHADA.",
  },
  {
    emoji: "🏛️",
    title: "Associations & GIE",
    description: "Un logiciel de gestion pour association, ONG et GIE : pilotez projets, budgets, membres et bilans avec une traçabilité complète.",
  },
  {
    emoji: "💰",
    title: "Cotisations, Tontines & Épargne",
    description: "L'application de gestion des cotisations et épargne idéale pour les tontines formalisées, mutuelles et groupements d'épargne.",
  },
];

export const AudienceSection = () => {
  return (
    <section id="audience" className="section-padding bg-background overflow-hidden section-deferred">
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-primary font-semibold mb-4">
              POUR QUI ?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              Moro s'adapte à votre réalité
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Que vous soyez une coopérative ou une association de
              1000 personnes, Moro grandit avec vous.
            </p>

            {/* Audience Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {audiences.map((audience, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`bg-card border border-border/50 rounded-xl p-5 hover:shadow-card transition-shadow ${
                    index === audiences.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="text-3xl mb-3 block">{audience.emoji}</span>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {audience.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {audience.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pb-6 sm:pb-0"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={audienceImage}
                alt="Communauté Moro"
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>

            {/* Quote Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 glass rounded-xl p-4 sm:p-5 shadow-elevated"
            >
              <p className="text-foreground italic mb-3 text-sm sm:text-base">
                "Moro nous a permis d'optimiser et structurer la gestion de nos projets afin de garantir la performance de notre association."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full" />
                <div>
                  <div className="font-semibold text-foreground">Alassane COULIBALY</div>
                  <div className="text-sm text-muted-foreground">Président, AERSP</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
