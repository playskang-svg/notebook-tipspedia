import type { UIStrings } from "../types";

export default {
  nav: {
    home: "홈",
    posts: "전체 글",
    categories: "카테고리",
    tags: "태그",
    about: "소개",
    archives: "글 보관함",
    search: "검색",
  },
  post: {
    publishedAt: "발행",
    updatedAt: "업데이트",
    sharePostIntro: "이 글 공유하기",
    sharePostOn: "{{platform}}에 이 글 공유하기",
    sharePostViaEmail: "이메일로 이 글 공유하기",
    tagLabel: "태그",
    backToTop: "맨 위로",
    goBack: "이전 화면",
    editPage: "글 수정",
    previousPost: "이전 글",
    nextPost: "다음 글",
  },
  pagination: {
    prev: "이전",
    next: "다음",
    page: "페이지",
  },
  home: {
    socialLinks: "소셜 링크",
    featured: "먼저 읽을 글",
    recentPosts: "최근 발행 글",
    allPosts: "전체 글 보기",
  },
  footer: {
    copyright: "저작권",
    allRightsReserved: "모든 권리를 보유합니다.",
  },
  pages: {
    tagTitle: "태그",
    tagDesc: "이 태그가 붙은 모든 글",

    tagsTitle: "태그별 보기",
    tagsDesc: "브랜드, 용도, 부품 이름으로 필요한 글을 찾으세요.",

    categoriesTitle: "고르는 기준별 카테고리",
    categoriesDesc:
      "용도, 예산, 사양, 모델 비교, 구매 전후 확인까지 고르는 순서대로 정리했습니다.",
    categoryTitle: "카테고리",

    postsTitle: "전체 글",
    postsDesc: "용도와 예산에 맞는 노트북을 고르는 데 필요한 글입니다.",

    archivesTitle: "글 보관함",
    archivesDesc: "발행 시기별로 글을 확인하세요.",

    searchTitle: "검색",
    searchDesc: "모델명, 브랜드, CPU·그래픽카드 이름으로 검색하세요.",
  },
  a11y: {
    skipToContent: "본문으로 바로가기",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    toggleTheme: "화면 테마 변경",
    searchPlaceholder: "노트북 글 검색",
    noResults: "검색 결과가 없습니다.",
    goToPreviousPage: "이전 페이지로 이동",
    goToNextPage: "다음 페이지로 이동",
  },
  notFound: {
    title: "페이지를 찾을 수 없습니다",
    message: "요청한 페이지가 없거나 이동되었습니다.",
    goHome: "홈으로 돌아가기",
  },
} satisfies UIStrings;
