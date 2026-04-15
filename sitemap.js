export default function sitemap() {
  const baseUrl = "https://shreemai.com";

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/Aboutus`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/Career`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/ContactUs`,
      lastModified: new Date(),
    },
  ];
}