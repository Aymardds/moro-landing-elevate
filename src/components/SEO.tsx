import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    ogImage?: string;
    ogType?: string;
    canonical?: string;
}

export const SEO = ({
    title = "Moro — Application gestion financière Afrique & financement PME",
    description = "Moro est l'application gestion financière Afrique pour entrepreneurs, coopératives agricoles, commerçants, associations et PME en Côte d'Ivoire (Abidjan), Sénégal, Mali, Burkina Faso, Cameroun et Guinée : comptabilité OHADA, saisie vocale (bambara, malinké, français, anglais, arabe), gestion de tontine, scoring financier et microfinance.",
    keywords = "application gestion financière Afrique, application de comptabilité pour PME Afrique, logiciel de gestion pour micro-entrepreneur Côte d'Ivoire, bilan OHADA automatique, générer bilan SYSCOHADA, application comptabilité OHADA, saisie vocale comptabilité, application comptabilité vocale, scoring financier, score de crédit entrepreneur, accès au microfinancement, comment obtenir un microcrédit, application cotisation tontine, gestion de tontine, gestion de coopérative agricole application, logiciel gestion association, GIE, application de gestion pour agriculteur, application pour commerçant, boutiquier, application gestion cotisations et épargne, application comptabilité Abidjan, gestion financière PME Côte d'Ivoire, microfinance Côte d'Ivoire entrepreneur, Sénégal, Mali, Burkina Faso, Cameroun, Guinée, comment faire un bilan OHADA simplement, comment tenir la comptabilité de sa coopérative, comment obtenir un financement pour ma PME en Afrique, application pour suivre ses ventes et dépenses sur téléphone, application de gestion gratuite pour entrepreneur africain",
    ogImage = "https://www.moro-apps.net/og-moro.jpg",
    ogType = "website",
    canonical = "https://www.moro-apps.net"
}: SEOProps) => {
    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title}</title>
            <meta name="title" content={title} />
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={ogType} />
            <meta property="og:url" content={canonical} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content="Moro — Application de gestion financière inclusive pour l'Afrique" />
            <meta property="og:site_name" content="Moro" />
            <meta property="og:locale" content="fr_FR" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={canonical} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />
            <meta name="twitter:image:alt" content="Moro — Application de gestion financière inclusive pour l'Afrique" />

            {/* Canonical URL */}
            <link rel="canonical" href={canonical} />
        </Helmet>
    );
};
