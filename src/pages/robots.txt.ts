import type { APIRoute } from "astro";

// tipspedia와 같은 규칙 — 검색결과 페이지는 막고, 검색·광고 크롤러는 이름을 적어 확실히 연다
// (Yeti=네이버, Daumoa=다음, Mediapartners-Google=애드센스)
const getRobotsTxt = (site: URL) => `User-agent: *
Allow: /
Disallow: /search/

User-agent: Yeti
Allow: /
Disallow: /search/

User-agent: Googlebot
Allow: /
Disallow: /search/

User-agent: Bingbot
Allow: /
Disallow: /search/

User-agent: Daumoa
Allow: /
Disallow: /search/

User-agent: Mediapartners-Google
Allow: /

Sitemap: ${new URL("sitemap-index.xml", site).href}
Sitemap: ${new URL("rss.xml", site).href}
`;

export const GET: APIRoute = ({ site }) =>
  new Response(getRobotsTxt(site!), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
