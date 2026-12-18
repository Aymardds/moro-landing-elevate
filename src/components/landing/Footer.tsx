import { Apple, PlayCircle, Facebook, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import moroLogo from "@/assets/moro-logo.webp";

const footerLinks = {
  product: {
    title: "Produit",
    links: [
      { label: "Fonctionnalités", href: "/#features", internal: false },
      { label: "Tarifs", href: "/#pricing", internal: false },
      { label: "Moro Business (PME)", href: "/comptabilite-pme-afrique", internal: true },
      { label: "Micro-entrepreneur CI", href: "/logiciel-gestion-micro-entrepreneur-cote-divoire", internal: true },
      { label: "Mises à jour", href: "/blog", internal: true },
    ],
  },
  resources: {
    title: "Ressources",
    links: [
      { label: "Blog", href: "/blog", internal: true },
      { label: "Galerie", href: "/gallery", internal: true },
      { label: "FAQ", href: "/#faq", internal: false },
      { label: "Contact", href: "/#contact", internal: false },
    ],
  },
  company: {
    title: "Entreprise",
    links: [
      { label: "À propos", href: "/#about", internal: false },
      { label: "Notre impact", href: "/gallery", internal: true },
      { label: "Partenariats IMF", href: "/business", internal: true },
      { label: "Témoignages", href: "/#trust", internal: false },
    ],
  },
  legal: {
    title: "Légal",
    links: [
      { label: "Confidentialité", href: "#", internal: false },
      { label: "CGU", href: "/cgu", internal: true },
      { label: "Cookies", href: "#", internal: false },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/Morofintech", label: "Facebook" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/74752803", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/morofintech", label: "Instagram" },
];

export const Footer = () => {
    // Prefetch routes on hover
    const prefetchRoute = (path: string) => {
      if (path === '/business' || path === '/comptabilite-pme-afrique') import('../../pages/Business');
      if (path === '/logiciel-gestion-micro-entrepreneur-cote-divoire') import('../../pages/MicroEntrepreneurCI');
      if (path === '/blog') import('../../pages/Blog');
      if (path === '/gallery') import('../../pages/Gallery');
      if (path === '/cgu') import('../../pages/CGU');
    };

  return (
    <footer className="bg-foreground text-background pt-16 pb-8">
      <div className="container-tight">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center mb-4">
              <img
                src={moroLogo}
                alt="Moro"
                className="h-10 w-auto brightness-0 invert dark:brightness-100 dark:invert-0"
                loading="lazy"
                decoding="async"
                width="120"
                height="40"
              />
            </Link>
            <p className="text-background/60 mb-6 max-w-xs">
              Moro, est une solution inclusive de gestion des opérations courantes et d'assistance financière aux micros projets.
            </p>
            {/* App Store Links */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://apps.apple.com/fr/app/moro/id6569222115"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-background/10 hover:bg-background/20 px-4 py-2 rounded-lg transition-colors"
              >
                <Apple className="w-5 h-5" />
                <span className="text-sm font-medium">App Store</span>
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.litekev.moro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-background/10 hover:bg-background/20 px-4 py-2 rounded-lg transition-colors"
              >
                <PlayCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Google Play</span>
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-semibold text-background mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.internal ? (
                      <Link
                        to={link.href}
                        onMouseEnter={() => prefetchRoute(link.href)}
                        className="text-background/60 hover:text-background transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-background/60 hover:text-background transition-colors"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} Moro. Tous droits réservés. | Powered by{" "}
            <a
              href="https://inexiumus.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-background transition-colors"
            >
              Inexiumus
            </a>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
