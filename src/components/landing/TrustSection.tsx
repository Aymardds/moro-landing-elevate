import { motion } from "framer-motion";
import { memo, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  DEFAULT_PARTNERS,
  getPartnerHeightClass,
  isValidPartnerLogoUrl,
  normalizePartnerWebsiteUrl,
  type PartnerSeed,
} from "@/lib/partners";

type DisplayPartner = PartnerSeed & { id?: string };

const stats = [
  { value: "+730", label: "Opérations enregistrées" },
  { value: "3,4 Mds", label: "FCFA de transactions totales" },
  { value: "16%", label: "Opérations justifiées" },
  { value: "2 000", label: "Utilisateurs" },
];

const testimonials = [
  {
    quote: "Avant Moro, on perdait des heures à gérer les cotisations sur papier. Maintenant, tout est automatique.",
    author: "Loukmane ",
    role: "Entrepreuneur indépendant",
    location: "Bouaké, Côte d'Ivoire",
  },
  {
    quote: "L'accès aux outils de microfinancement via Moro a permis à notre coopérative de mieux s'organiser.",
    author: "Maman Yvone",
    role: "Présidente, AFDD",
    location: "Logoualé, Côte d'Ivoire",
  },
  {
    quote: "Simple, efficace, et ça marche même quand le réseau est faible. Exactement ce qu'il nous fallait.",
    author: "Assemian Celestin",
    role: "Commerçant au Marché d'adjamé",
    location: "Abidjan, Côte d'Ivoire",
  },
];

export const TrustSection = memo(() => {
  const [partners, setPartners] = useState<DisplayPartner[]>(DEFAULT_PARTNERS);

  useEffect(() => {
    let active = true;
    const fetchPartners = async () => {
      const { data, error } = await supabase
        .from("partners")
        .select("id, name, logo_url, website_url, height_class, display_order, is_active")
        .eq("is_active", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (active && !error && data && data.length > 0) {
        setPartners(data.filter((partner) => isValidPartnerLogoUrl(partner.logo_url)));
      }
    };

    fetchPartners();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section-padding bg-background section-deferred">
      <div className="container-tight">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-hero rounded-3xl p-8 md:p-12 mb-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/80 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-primary font-semibold mb-4">
            TÉMOIGNAGES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-foreground">
            Ils nous font confiance
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border/50 rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-elevated transition-shadow"
            >
              {/* Quote */}
              <div className="text-4xl text-primary/20 mb-4">"</div>
              <p className="text-foreground mb-6 leading-relaxed">
                {testimonial.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 pt-16 border-t border-border"
        >
          <p className="text-center text-muted-foreground mb-8 font-medium">
            Ils soutiennent notre mission
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {partners.map((partner, i) => {
              const websiteUrl = partner.website_url
                ? normalizePartnerWebsiteUrl(partner.website_url)
                : "";
              const logoImg = (
                <img
                  src={partner.logo_url}
                  alt={partner.name}
                  title={partner.name}
                  loading="lazy"
                  decoding="async"
                  className={`${getPartnerHeightClass(partner.height_class)} object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100`}
                />
              );

              return websiteUrl ? (
                <a
                  key={partner.id || `${partner.name}-${i}`}
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={partner.name}
                  className="inline-flex items-center"
                >
                  {logoImg}
                </a>
              ) : (
                <span
                  key={partner.id || `${partner.name}-${i}`}
                  className="inline-flex items-center"
                >
                  {logoImg}
                </span>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
});
