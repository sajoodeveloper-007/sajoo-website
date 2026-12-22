import type { ArticleBlock } from "@/content/articles";

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="mt-10 mb-5 text-[40px] leading-[1.4] font-black tracking-[-0.04em] text-black first:mt-0">
          {block.text}
        </h2>
      );
    case "paragraph":
      return <p className="mb-5 last:mb-0">{block.text}</p>;
    case "list":
      return (
        <ul className="my-8 list-disc pl-5">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
  }
}

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="type-body text-prose">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
