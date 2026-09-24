# 노트북피디아 (notebook.tipspedia.kr)

용도와 예산에 맞는 노트북을 **제조사 공식 사양으로 비교해 고르는 법**을 정리하는 사이트. 팁스피디아(tipspedia.kr)의 서브도메인 자매 사이트다.

`AGENTS.md`는 이 파일의 링크다. 글을 쓰기 전에 **`CONTENT_GUIDE.md`를 먼저 읽는다.**

## 구조 (Astro + blog0001 테마)

2026-09-24 `playskang-svg/blog0001`(AstroPaper v6 기반, MIT) 테마를 그대로 가져와 만들었다. blog0001이 tipspedia(AstroPaper 원본)보다 Lighthouse 성능이 높게 나온 이유는 **웹폰트를 받지 않는 것**(시스템 한글 폰트 `Pretendard, "Noto Sans KR", …` 순서로 지정만 함)이라 이 방식을 유지한다. 여행 전용 기능(숙소 추천·여행 프로모션·제휴 카탈로그·Decap CMS 관리자)은 걷어냈다.

| 경로 | 내용 |
|---|---|
| `src/content/posts/published/<카테고리>/<slug>.md` | 글 한 편 = 파일 하나. 주소는 `/posts/<slug>/`(카테고리 폴더는 주소에 안 들어간다) |
| `src/content/templates/notebook-guide-template.md` | 새 글 빈 틀(콘텐츠 로더 밖이라 빌드에 안 들어간다) |
| `src/content/pages/*.md` | 소개(`about`)·편집 원칙·개인정보처리방침·이용약관·문의. `about`은 `src/pages/about.astro`, 나머지는 `src/pages/[page].astro`가 그린다 |
| `src/data/categories.ts` | 카테고리 5개(slug·이름·설명·다루는 주제). frontmatter `category`는 여기 slug만 허용 |
| `src/content.config.ts` | 글 스키마(zod) — `category`·`keyword`·`decision`·`sourceCheckedAt`(필수)·`models`·`affiliateLinks` |
| `astro-paper.config.ts` | 사이트 이름·주소·설명·저자·소셜·기능 스위치 |
| `src/i18n/lang/ko.ts` | 테마 UI 문구(한국어) |
| `src/layouts/{Layout,PostLayout}.astro` | 공통 head(메타·robots·JSON-LD)와 글 상세 틀 |
| `src/lib/affiliate.ts` · `data/affiliate-links.json` · `scripts/sync-affiliate-links.mjs` | affiliatelink 중앙 저장소 연동(템플릿 그대로 복사) |
| `src/lib/rehype-affiliate-rel.mjs` | 본문의 제휴 URL에 `rel="sponsored nofollow noopener noreferrer"` 자동 부여 |
| `src/utils/ogFonts.ts` · `src/og-fonts/` | OG 이미지(satori)용 Pretendard WOFF — 빌드 때만 읽고 방문자에겐 보내지 않는다 |
| `src/lib/rehype-table-wrap.mjs` | 본문 표를 가로 스크롤 틀(`.table-wrap`)로 감싼다. 표 디자인은 `src/styles/typography.css` |
| `scripts/validate-content.mjs` | 콘텐츠 게이트: WebP 전용 + 공개 글 본문 공백 제외 2,000자 + 출처 2곳 |

주의할 점:
- **`/tags/*`·`/search/`·404는 `noindex`이고 사이트맵에서 뺐다.** 태그는 글마다 거의 안 겹쳐 얇은 페이지만 쌓이기 때문(팁스피디아와 같은 이유). 색인 대상은 홈·글·`/categories/*`·`/posts/`·`/archives/`·정책 문서.
- 모든 내부 주소는 **끝에 `/`가 붙는다**(테마 기본). Workers도 `html_handling: "auto-trailing-slash"`로 맞췄다. 바꾸지 않는다.
- 이미지는 `passthroughImageService`(빌드 때 변환 안 함)라 **WebP로 올린다**. PNG/JPG가 main에 올라오면 `webp-convert` 워크플로가 바꿔 다시 커밋한다.
- 원본 blog0001/AstroPaper는 OG 이미지를 Google Sans Code로 그려 **한글 제목이 □로 깨진다.** 여기선 Pretendard로 고쳤다(blog0001 쪽은 아직 그대로).
- 새 라이브러리를 들이기 전에 먼저 확인한다.

## 명령

```bash
npm install          # 최초 1회 (또는 package.json 변경 후)
npm run dev          # http://localhost:4321 (predev로 제휴링크 동기화)
npm run build        # 제휴링크 동기화 → 콘텐츠 게이트 → astro check → astro build → Pagefind 색인 — CI와 같은 게이트
npm run lint         # eslint
npm run format       # prettier (CI는 format:check)
npm run preview      # dist/ 미리보기 (Workers에 올라갈 결과물과 동일)
npm run sync:affiliate   # ../affiliatelink/data/affiliate-links.json → data/ (없으면 커밋된 사본 사용)
```

## 배포 — Cloudflare Workers (정적 에셋)

- Worker 이름 `notebook-tipspedia`, 도메인 `notebook.tipspedia.kr`(2026-09-24 사용자 결정으로 Firebase Hosting에서 옮김). Worker 스크립트 없이 `dist/`를 정적 에셋으로만 서빙한다 — 설정은 `wrangler.jsonc`.
- **브랜치 → PR → main 머지**하면 `.github/workflows/deploy.yml`이 lint·format·build 검증 후 `wrangler deploy`한다. PR에서는 검증만 한다.
- 저장소 시크릿: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. 없으면 배포 단계만 건너뛴다.
- 커스텀 도메인은 `wrangler.jsonc`의 `routes`(`custom_domain: true`)가 배포 때 Cloudflare 존 `tipspedia.kr`에 레코드를 만들어 연결한다. 같은 이름의 레코드가 이미 있으면 연결이 실패하므로 지우고 다시 배포한다. Workers 커스텀 도메인은 프록시(주황 구름)가 정상이다.
- `workers_dev: false` — workers.dev 주소는 열지 않는다(정본과 중복 색인 방지).
- 헤더(캐시·보안)는 `public/_headers`, `/sitemap.xml → /sitemap-index.xml` 301은 `public/_redirects`. 빌드 때 `dist/`로 복사되고 wrangler가 읽는다.
- 수동 배포: `npm run build && npx wrangler deploy`
- `webp-convert` 워크플로가 봇 권한으로 main에 커밋한 변경은 배포 워크플로를 깨우지 않는다 — 그 뒤 배포가 필요하면 Actions에서 `Deploy to Cloudflare Workers`를 수동 실행한다.

## 지켜야 할 것

- 대표 사진은 Unsplash에서 골라 1200×675 WebP로 줄여 넣고 작가를 표기한다(`imageCredit`·`imageCreditUrl`, 없으면 빌드 실패). 세대를 확인할 수 없는 제품 사진은 캡션에 "예시 사진"이라고 밝힌다. 사람이 나오면 한국인만. 글 머리 "핵심 사양" 카드는 `keySpecs`(짝수 개).
- **사양은 제조사 공식 사양표, 부품 설명은 부품사 공식 자료로 확인한 것만.** 확인일(`sourceCheckedAt`)과 출처(`## 확인한 출처` 2곳 이상)를 남긴다. 지어낸 사용 후기·체감 평가·인물·숫자 금지("써 보니" 금지).
- **제휴 링크는 affiliatelink `link_key`로만.** frontmatter `affiliateLinks`에 key가 하나라도 있으면 글 첫머리에 쿠팡 파트너스 고지 문구가 자동으로 붙는다. 본문에 제휴 URL을 넣었는데 frontmatter를 비우면 고지가 빠진다 — 반드시 둘 다. 없는 key·retired key는 빌드가 막는다. 쿠팡 access/secret key 같은 자격증명은 이 저장소에 넣지 않는다.
- **새 글 주제는 `goldkey`로 고른다.** 월 검색량 300 미만은 쓰지 않는다(팁스피디아와 같은 기준). 포스팅당 메인 키워드 1개(`keyword:`)·연관 키워드 2~3개, 기존 글의 `keyword:`와 겹치지 않게.
- **가전비교연구소와 겹치지 않게** 노트북(과 노트북 주변기기 선택 기준)만 쓴다. 생활 돈·권리 주제는 팁스피디아 몫.
- 애드센스 광고 스크립트·사이트 인증 메타는 아직 넣지 않았다. 네이버 서치어드바이저 인증값은 `astro-paper.config.ts`의 `site.naverVerification`에 넣으면 메타태그가 붙는다.
- 문의 이메일은 `cosmos0302@kakao.com`(팁스피디아와 같음).
