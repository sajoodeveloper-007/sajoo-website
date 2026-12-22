import type { LegalBlock, LegalSpan } from "@/content/legal";

function Spans({ spans }: { spans: LegalSpan[] }) {
  return spans.map((span, index) =>
    span.bold ? <strong key={index}>{span.text}</strong> : span.text,
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p>
          <Spans spans={block.spans} />
        </p>
      );
    case "list":
      return (
        <ul className="mt-8 list-disc pl-5">
          {block.items.map((spans, index) => (
            <li key={index}>
              <Spans spans={spans} />
            </li>
          ))}
        </ul>
      );
    case "spacer":
      return <div aria-hidden="true" className="h-[1lh]" />;
  }
}

export function LegalBody({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <div className="type-body space-y-5 break-words text-prose">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
