# 노트북피디아 · notebook.tipspedia.kr

용도와 예산에 맞는 노트북을 제조사 공식 사양으로 비교해 고르는 법을 정리하는 사이트.

- 테마: [blog0001](https://github.com/playskang-svg/blog0001) (AstroPaper v6 기반, MIT) — 웹폰트 없이 시스템 한글 폰트를 써서 가볍다
- 배포: Cloudflare Workers (`notebook-tipspedia`, 정적 에셋), main 머지 시 자동 — 저장소 시크릿 `CLOUDFLARE_API_TOKEN`·`CLOUDFLARE_ACCOUNT_ID` 필요
- 제휴 링크: [affiliatelink](https://github.com/playskang-svg/affiliatelink) 중앙 저장소의 `link_key`

```bash
npm install
npm run dev     # 개발 서버
npm run build   # 콘텐츠 게이트 + 타입 체크 + 빌드 + 검색 색인
```

작업 규칙은 [CLAUDE.md](./CLAUDE.md), 글쓰기 규칙은 [CONTENT_GUIDE.md](./CONTENT_GUIDE.md).

라이선스: 테마 코드 MIT(`LICENSE`), OG 이미지용 Pretendard 폰트 SIL OFL 1.1(`src/og-fonts/LICENSE.txt`).
