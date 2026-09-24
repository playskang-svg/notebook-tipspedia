// OG 이미지(satori)용 한글 폰트. 빌드 시에만 읽고 방문자에게는 전송하지 않는다.
// 원본 AstroPaper/blog0001은 Google Sans Code(한글 글리프 없음)를 써서 한글 제목이 □로 깨졌다.
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// 빌드 산출물(dist/.prerender)로 번들되면 import.meta.url 기준 경로가 깨지므로 저장소 루트 기준으로 읽는다.
const FONT_DIR = join(process.cwd(), "src/og-fonts");

let cache: Promise<[ArrayBuffer, ArrayBuffer]> | null = null;

export function loadOgFonts() {
  cache ??= Promise.all(
    ["Pretendard-Regular.woff", "Pretendard-Bold.woff"].map(async name => {
      const buf = await readFile(join(FONT_DIR, name));
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
    })
  ) as Promise<[ArrayBuffer, ArrayBuffer]>;
  return cache;
}

export const OG_FONT_FAMILY = "Pretendard";
