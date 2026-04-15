
import ContactSection from "./ContactSection";
// ✅ SEO Metadata (WORKS ONLY HERE)
export const metadata = {
  title: "Contact Us | Shreem AI",
  description:
    "Get in touch with Shreem AI. Contact us for AI solutions, web development, mobile apps, and digital marketing services in Pune, India.",
  keywords: [
    "contact Shreem AI",
    "AI company Pune contact",
    "web development company contact India",
    "digital marketing agency Pune contact",
  ],
  openGraph: {
    title: "Contact Shreem AI",
    description:
      "Reach out to Shreem AI for innovative AI and digital solutions.",
    url: "https://yourdomain.com/ContactUs",
    siteName: "Shreem AI",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}