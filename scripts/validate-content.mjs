#!/usr/bin/env node
/* eslint-disable no-console */
// 콘텐츠 게이트. build 맨 앞에서 돈다(npm run content:validate로 단독 실행 가능).
//   1) 포스팅 이미지는 WebP만 (blog0001 테마 규칙 — passthroughImageService라 빌드 때 변환하지 않는다)
//   2) 공개 글은 본문 공백 제외 2,000자 이상, "## 확인한 출처" 아래 목록 2곳 이상 (팁스피디아와 같은 기준)

import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative } from "node:path";

const root = process.cwd();
const postsRoot = join(root, "src/content/posts/published");
const imagesRoot = join(root, "src/assets/images/posts");
const MIN_CHARS = 2000;
const MIN_SOURCES = 2;
const errors = [];

async function walk(directory) {
  if (!existsSync(directory)) return [];
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

function splitFrontmatter(source) {
  const match = source
    .replace(/\r\n/g, "\n")
    .match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return match ? { frontmatter: match[1], body: match[2] } : null;
}

function sourceCount(body) {
  const section = body.split(/^##\s+확인한 출처\s*$/m)[1];
  if (!section) return 0;
  // 다음 h2가 나오기 전까지만 센다
  const own = section.split(/^##\s+/m)[0];
  return (own.match(/^\s*[-*]\s+\S/gm) ?? []).length;
}

function charCount(body) {
  const plain = body
    .replace(/^import\s.+$/gm, "")
    .replace(/<[^>]+>/g, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*|`/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  return plain.replace(/\s/g, "").length;
}

const imageFiles = await walk(imagesRoot);
for (const file of imageFiles) {
  const extension = extname(file).toLowerCase();
  if ([".md", ".gitkeep"].includes(extension) || file.endsWith(".gitkeep")) {
    continue;
  }
  if (extension !== ".webp") {
    errors.push(
      `${relative(root, file)}: 포스팅 래스터 이미지는 .webp만 허용됩니다.`
    );
  }
}

const postFiles = (await walk(postsRoot)).filter(file =>
  [".md", ".mdx"].includes(extname(file).toLowerCase())
);

const rasterExtension = /\.(?:avif|gif|jpe?g|png|tiff?)(?:[?#][^\s"')]+)?/i;
let published = 0;
for (const file of postFiles) {
  const rel = relative(root, file);
  const source = await readFile(file, "utf8");
  const badReferences = source.match(rasterExtension) ?? [];
  for (const reference of badReferences) {
    errors.push(`${rel}: ${reference} 대신 WebP 이미지를 사용하세요.`);
  }

  const ogImage = source.match(/^ogImage:\s*(.+)$/m)?.[1]?.trim();
  if (ogImage && !ogImage.toLowerCase().endsWith(".webp")) {
    errors.push(`${rel}: ogImage도 .webp 파일이어야 합니다.`);
  }

  const doc = splitFrontmatter(source);
  if (!doc) {
    errors.push(`${rel}: frontmatter가 없습니다.`);
    continue;
  }
  if (/^draft:\s*true\s*$/m.test(doc.frontmatter)) continue;
  published++;

  const chars = charCount(doc.body);
  const sources = sourceCount(doc.body);
  if (chars < MIN_CHARS) {
    errors.push(`${rel}: 본문 ${chars}자 (기준 공백 제외 ${MIN_CHARS}자)`);
  }
  if (sources < MIN_SOURCES) {
    errors.push(
      `${rel}: "## 확인한 출처" 목록 ${sources}곳 (기준 ${MIN_SOURCES}곳)`
    );
  }
}

if (errors.length > 0) {
  console.error("콘텐츠 검증 실패:\n");
  errors.forEach(error => console.error(`- ${error}`));
  process.exit(1);
}

console.log(
  `콘텐츠 검증 통과: 공개 글 ${published}개(초안 포함 ${postFiles.length}개), 포스팅 이미지 ${imageFiles.filter(file => extname(file).toLowerCase() === ".webp").length}개`
);
