import { defineConfig, envField, svgoOptimizer } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import rehypeCallouts from "rehype-callouts";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import config from "./astro-paper.config";
import rehypeTableScope from "./src/lib/rehype-table-scope.mjs";
import rehypeTableWrap from "./src/lib/rehype-table-wrap.mjs";
import rehypeAffiliateRel from "./src/lib/rehype-affiliate-rel.mjs";

import { passthroughImageService } from "astro/config";

export default defineConfig({
  site: config.site.url,
  image: {
    service: passthroughImageService(),
  },
  integrations: [
    mdx(),
    sitemap({
      // /tags/**는 noindex(얇은 페이지 방지), /search는 검색결과 페이지라 사이트맵에서 뺀다
      filter: page => !page.includes("/tags") && !page.includes("/search"),
    }),
  ],
  i18n: {
    locales: ["ko"],
    defaultLocale: "ko",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    processor: unified({
      remarkPlugins: [
        [remarkToc, { heading: "목차", maxDepth: 2 }],
        [remarkCollapse, { test: "목차", summary: "목차" }],
      ],
      rehypePlugins: [
        rehypeCallouts,
        rehypeTableScope,
        rehypeTableWrap,
        rehypeAffiliateRel,
      ],
    }),
    shikiConfig: {
      themes: { light: "min-light", dark: "night-owl" },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});
