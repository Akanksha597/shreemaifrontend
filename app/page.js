import AnimatedBanner from "./Compoent/Homepage/Homebanner";
import Aireplaces from "./Compoent/Homepage/Aireplaces";
import CompanyOverview from "./Compoent/Homepage/CompanyOverview";
import TrustedBrands from "./Compoent/Homepage/TrustedBrands";
import StatsSection from "./Compoent/Homepage/StatsSection";
import ProjectsSection from "./Compoent/Homepage/projectsSection";
import FaqSection from "./Compoent/Homepage/Faq";
import Letstalk from "./Compoent/Homepage/Letstalk";
import Testrominal from "./Compoent/Homepage/Testrominal";
import ServicesSection from "./Compoent/Homepage/homeservices";

// ✅ Page SEO
export const metadata = {
  title: "Shreem AI | AI-Powered Digital Solutions Company",
  description:
    "Shreem AI helps businesses grow with AI-powered website development, mobile apps, SaaS platforms, and intelligent automation solutions.",
};

export default function Home() {
  return (
    <>
      {/* ✅ SEO H1 */}
      <h1 className="visually-hidden">
        Shreem AI - AI-Powered Product Engineering Company
      </h1>

      {/* ✅ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Shreem AI",
            url: "https://shreemai.com",
          }),
        }}
      />

      <AnimatedBanner />
      <CompanyOverview />
      <TrustedBrands />
      <StatsSection />
      <Aireplaces />
      <ServicesSection />
      <Testrominal />
      <ProjectsSection />
      <FaqSection />
      <Letstalk />
    </>
  );
}