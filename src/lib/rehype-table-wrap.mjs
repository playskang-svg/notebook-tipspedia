// 본문 표를 가로 스크롤 틀(.table-wrap)로 감싼다. 좁은 화면에서 표가 넘쳐도 페이지 전체가
// 옆으로 밀리지 않게 하고, 키보드로도 스크롤할 수 있게 tabindex를 준다.
export default function rehypeTableWrap() {
  const walk = node => {
    if (!node.children) return;
    node.children = node.children.map(child => {
      if (child.type === "element" && child.tagName === "table") {
        return {
          type: "element",
          tagName: "div",
          properties: {
            className: ["table-wrap"],
            role: "region",
            ariaLabel: "표",
            tabIndex: 0,
          },
          children: [child],
        };
      }
      walk(child);
      return child;
    });
  };
  return tree => walk(tree);
}
