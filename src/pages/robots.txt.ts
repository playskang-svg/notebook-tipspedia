import type { APIRoute } from "astro";

// tipspedia와 같은 규칙 — 검색결과 페이지는 막고, 애드센스 크롤러는 따로 연다
const getRobotsTxt = (sitemapURL: URL) => `User-agent: *
Allow: /
Disallow: /search/

User-agent: Mediapartners-Google
Allow: /

Sitemap: ${sitemapURL.href}
`;

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL("sitemap-index.xml", site);
  return new Response(getRobotsTxt(sitemapURL));
};
