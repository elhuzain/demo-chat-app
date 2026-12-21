import type { ReactNode } from "react";
import { parseMarkdown, type Inline } from "@/lib/markdown";
import { CodeBlock } from "../code-block";
import { InlineCode } from "../inline-code";
import { Mention } from "../mention";

type MarkdownProps = {
  source: string;
  /** Names that can be mentioned. Any other @word stays plain text. */
  names?: string[];
};

export function Markdown({ source, names = [] }: MarkdownProps) {
  const renderInline = (nodes: Inline[]): ReactNode =>
    nodes.map((node, index) => {
      switch (node.type) {
        case "code":
          return <InlineCode key={index}>{node.value}</InlineCode>;
        case "bold":
          return (
            <strong key={index} className="font-medium">
              {renderInline(node.children)}
            </strong>
          );
        case "italic":
          return <em key={index}>{renderInline(node.children)}</em>;
        case "mention":
          return names.includes(node.value) ? (
            <Mention key={index} name={node.value} />
          ) : (
            `@${node.value}`
          );
        case "text":
          return node.value;
      }
    });

  return (
    <div className="type-body flex flex-col gap-1.5 break-words">
      {parseMarkdown(source).map((block, index) => {
        switch (block.type) {
          case "code":
            return <CodeBlock key={index} code={block.value} />;
          case "list":
            return (
              <ul key={index} className="list-disc pl-[22px]">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </ul>
            );
          case "paragraph":
            return (
              <p key={index} className="whitespace-pre-wrap">
                {renderInline(block.children)}
              </p>
            );
        }
      })}
    </div>
  );
}
