import { sanitizeRichText } from "@/lib/cms/text";

export function RichText({ value, className }) {
  const html = sanitizeRichText(value);
  if (!html) return null;
  if (!/<[a-z][\s\S]*>/i.test(html)) {
    return <p className={className}>{html}</p>;
  }
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
