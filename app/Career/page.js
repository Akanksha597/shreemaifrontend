import CarrerClient from "./CarrerClient";

export const metadata = {
  title: "Careers at Shreem AI | Join Our Team",
  description:
    "Join Shreem AI and build your career in AI, development, and innovation.",
  openGraph: {
    title: "Careers at Shreem AI",
    description: "Explore exciting job opportunities at Shreem AI.",
    url: "https://shreemai.com/Career",
    siteName: "Shreem AI",
    type: "website",
  },
};

export default function Page() {
  return <CarrerClient />;
}