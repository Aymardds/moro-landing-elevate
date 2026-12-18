import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { BusinessHero } from "@/components/business/BusinessHero";
import { BusinessInsight } from "@/components/business/BusinessInsight";
import { BusinessJourney } from "@/components/business/BusinessJourney";
import { BusinessCertification } from "@/components/business/BusinessCertification";
import { BusinessImpact } from "@/components/business/BusinessImpact";
import { BusinessTools } from "@/components/business/BusinessTools";
import { BusinessPricing } from "@/components/business/BusinessPricing";
import { SEO } from "@/components/SEO";
import { Link, useLocation } from "react-router-dom";

const Business = () => {
    const location = useLocation();
    const canonicalUrl =
        location.pathname === "/comptabilite-pme-afrique"
            ? "https://www.moro-apps.net/comptabilite-pme-afrique"
            : "https://www.moro-apps.net/business";

    return (
        <div className="min-h-screen">
            <SEO
                title="Application de comptabilité pour PME Afrique — Bilan OHADA | Moro Business"
                description="Moro Business est l'application de comptabilité pour PME Afrique : gestion financière PME Côte d'Ivoire (Abidjan), Sénégal, Mali, Burkina Faso, Cameroun et Guinée. Générez un bilan SYSCOHADA automatique, certifiable pour le microfinancement."
                keywords="application de comptabilité pour PME Afrique, application comptabilité OHADA, bilan OHADA automatique, générer bilan SYSCOHADA, gestion financière PME Côte d'Ivoire, application comptabilité Abidjan, comment faire un bilan OHADA simplement, comment tenir la comptabilité de sa coopérative, comment obtenir un financement pour ma PME en Afrique, gestion de coopérative agricole application, logiciel gestion association, GIE, moro business"
                canonical={canonicalUrl}
                ogType="website"
            />
            <Header />
            <main>
                <BusinessHero />
                <BusinessInsight />
                <BusinessTools />
                <BusinessJourney />
                <BusinessCertification />
                <BusinessImpact />
                <BusinessPricing />

                {/* Footer CTA Section */}
                <section className="bg-[#1e6641] py-24 px-8 sm:px-12 lg:px-20 text-center relative overflow-hidden font-futura">
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_120%,rgba(0,0,0,0.2)_0%,transparent_60%)] pointer-events-none" />

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.15] mb-6">
                            Votre comptabilité OHADA,<br />en un tap. Certifiée.
                        </h2>
                        <p className="text-lg text-white/75 mb-10 max-w-lg mx-auto leading-relaxed">
                            Rejoignez les entrepreneurs africains qui transforment leur activité informelle en dossier financier certifié.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/#download-cta" className="inline-block bg-white hover:bg-[#e8f5ee] text-[#1e6641] px-10 py-4 rounded-xl text-base font-bold transition-all hover:-translate-y-1 active:translate-y-0">
                                📥 Télécharger Moro
                            </Link>
                            <button className="bg-transparent border-2 border-white/40 hover:border-white hover:bg-white/10 text-white px-10 py-4 rounded-xl text-base font-bold transition-all">
                                🤝 Partenariat IMF
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Business;
