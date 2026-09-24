import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";
import { CATEGORY_SLUGS } from "@/data/categories";

export const BLOG_PATH = "src/content/posts/published";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      category: z.enum(CATEGORY_SLUGS),
      // goldkey로 고른 대표 키워드 1개 — 기존 글과 겹치지 않게 관리한다
      keyword: z.string(),
      decision: z.string(),
      // 사양·가격을 공식 출처에서 확인한 날짜(필수 — 노트북 사양·가격은 자주 바뀐다)
      sourceCheckedAt: z.date(),
      // 글에서 다루는 모델명(정확한 공식 모델명)
      models: z.array(z.string()).default([]),
      // affiliatelink 저장소의 link_key. 하나라도 있으면 쿠팡 파트너스 고지가 붙는다
      affiliateLinks: z.array(z.string()).default([]),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
