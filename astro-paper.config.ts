import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://notebook.tipspedia.kr/",
    title: "노트북피디아",
    description:
      "용도와 예산에 맞는 노트북을 제조사 공식 사양으로 비교해 고르는 법을 정리합니다.",
    author: "노트북피디아 편집팀",
    profile: "https://notebook.tipspedia.kr/about/",
    ogImage: "og.png",
    lang: "ko",
    timezone: "Asia/Seoul",
    dir: "ltr",
    // 네이버 서치어드바이저 소유확인 (2026-11-11)
    naverVerification: "fafa8a2f680dc889470876de958532e36e59ba9e",
  },
  posts: {
    perPage: 10,
    perIndex: 6,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
  },
  socials: [{ name: "mail", url: "mailto:cosmos0302@kakao.com" }],
  shareLinks: [
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    {
      name: "mail",
      url: "mailto:?subject=%EB%85%B8%ED%8A%B8%EB%B6%81%ED%94%BC%EB%94%94%EC%95%84%20%EA%B8%80%20%EA%B3%B5%EC%9C%A0&body=",
    },
  ],
});
