import { Streamdown } from "streamdown";

/** Render Markdown locally with the application's existing GFM-capable renderer. */
export default function MarkdownDocument({ source, raw = false }: { source: string; raw?: boolean }) {
  if (raw) return <pre className="markdown-source">{source}</pre>;
  return <div className="markdown-content"><Streamdown>{source}</Streamdown></div>;
}
