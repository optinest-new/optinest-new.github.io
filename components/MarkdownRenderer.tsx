interface MarkdownRendererProps {
  html: string;
}

export function MarkdownRenderer({ html }: MarkdownRendererProps) {
  return <div className="prose-content" dangerouslySetInnerHTML={{ __html: html }} />;
}
