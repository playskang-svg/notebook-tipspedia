import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";
import { CATEGORY_SLUGS } from "@/data/categories";

export const BLOG_PATH = "src/content/posts/published";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z
      .object({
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
        // 글 머리 "핵심 사양" 카드 — 사양표 전체는 본문 표로, 여기엔 판단에 필요한 4~6개만
        keySpecs: z
          .array(z.object({ label: z.string(), value: z.string() }))
          .max(8)
          // 2열 격자라 홀수면 빈칸이 생긴다
          .refine(list => list.length % 2 === 0, "keySpecs는 짝수 개로 쓴다")
          .default([]),
        // 대표 사진(src/assets/images/posts/*.webp). 출처·작가 표기가 필수라 credit 없이 쓸 수 없다
        image: image().optional(),
        imageAlt: z.string().optional(),
        imageCaption: z.string().optional(),
        imageCredit: z.string().optional(),
        imageCreditUrl: z.url().optional(),
        tags: z.array(z.string()).default(["others"]),
        ogImage: image().or(z.string()).optional(),
        description: z.string(),
        canonicalURL: z.string().optional(),
        hideEditPost: z.boolean().optional(),
        timezone: z.string().optional(),
      })
      .refine(
        d => !d.image || (d.imageAlt && d.imageCredit && d.imageCreditUrl),
        {
          message:
            "image를 쓰면 imageAlt·imageCredit·imageCreditUrl도 채워야 합니다",
        }
      ),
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
