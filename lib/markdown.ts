/** The small Markdown subset that chat messages support. */
export type Inline =
  | { type: "text" | "code" | "mention"; value: string }
  | { type: "bold" | "italic"; children: Inline[] };

export type Block =
  | { type: "paragraph"; children: Inline[] }
  | { type: "list"; items: Inline[][] }
  | { type: "code"; value: string };

const INLINE =
  /`([^`\n]+)`|\*\*(.+?)\*\*|(?<![\p{L}\p{N}_])_([^_\n]+)_(?![\p{L}\p{N}_])|(?<![\p{L}\p{N}_])@([\p{L}\p{M}\p{N}_]+)/gu;
const LIST_ITEM = /^\s*[-*]\s+(.*)$/;
const FENCE = /^```/;

export function parseInline(source: string): Inline[] {
  const nodes: Inline[] = [];
  let end = 0;

  for (const match of source.matchAll(INLINE)) {
    const [whole, code, bold, italic, mention] = match;
    if (match.index > end) {
      nodes.push({ type: "text", value: source.slice(end, match.index) });
    }
    if (code) nodes.push({ type: "code", value: code });
    else if (bold) nodes.push({ type: "bold", children: parseInline(bold) });
    else if (italic) nodes.push({ type: "italic", children: parseInline(italic) });
    else nodes.push({ type: "mention", value: mention });
    end = match.index + whole.length;
  }

  if (end < source.length) nodes.push({ type: "text", value: source.slice(end) });
  return nodes;
}

export function parseMarkdown(source: string): Block[] {
  const lines = source.split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    if (FENCE.test(lines[i])) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !FENCE.test(lines[i])) code.push(lines[i++]);
      i++; // closing fence
      blocks.push({ type: "code", value: code.join("\n") });
    } else if (LIST_ITEM.test(lines[i])) {
      const items: Inline[][] = [];
      for (let item; i < lines.length && (item = LIST_ITEM.exec(lines[i])); i++) {
        items.push(parseInline(item[1]));
      }
      blocks.push({ type: "list", items });
    } else if (lines[i].trim() === "") {
      i++;
    } else {
      const text: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !FENCE.test(lines[i]) &&
        !LIST_ITEM.test(lines[i])
      ) {
        text.push(lines[i++]);
      }
      blocks.push({ type: "paragraph", children: parseInline(text.join("\n")) });
    }
  }

  return blocks;
}

/** Which of these names the text mentions. Ignores anything inside code. */
export function findMentions(source: string, names: string[]): string[] {
  const found = new Set<string>();
  const visit = (nodes: Inline[]) => {
    for (const node of nodes) {
      if (node.type === "mention") found.add(node.value);
      else if ("children" in node) visit(node.children);
    }
  };
  for (const block of parseMarkdown(source)) {
    if (block.type === "paragraph") visit(block.children);
    else if (block.type === "list") block.items.forEach(visit);
  }
  return names.filter((name) => found.has(name));
}
