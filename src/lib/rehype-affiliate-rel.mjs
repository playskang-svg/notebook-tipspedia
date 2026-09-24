// 본문 마크다운의 제휴 링크에 rel="sponsored nofollow noopener noreferrer"와 새 창 열기를 붙인다.
// 구글 검색 정책상 대가성 링크는 sponsored로 표시해야 한다. 판정은 affiliatelink 사본의 URL 호스트로 한다.
import { readFileSync } from "node:fs";

const data = JSON.parse(
  readFileSync(
    new URL("../../data/affiliate-links.json", import.meta.url),
    "utf8"
  )
);

const hosts = new Set(
  data.links
    .map(l => {
      try {
        return new URL(l.url).host.toLowerCase();
      } catch {
        return "";
      }
    })
    .filter(Boolean)
);

function isAffiliate(href) {
  try {
    return hosts.has(new URL(href).host.toLowerCase());
  } catch {
    return false;
  }
}

export default function rehypeAffiliateRel() {
  const visit = node => {
    if (
      node.type === "element" &&
      node.tagName === "a" &&
      typeof node.properties?.href === "string" &&
      isAffiliate(node.properties.href)
    ) {
      node.properties.rel = ["sponsored", "nofollow", "noopener", "noreferrer"];
      node.properties.target = "_blank";
    }
    node.children?.forEach(visit);
  };
  return tree => visit(tree);
}
