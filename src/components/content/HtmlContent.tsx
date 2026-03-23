import fs from "fs";
import path from "path";

type HtmlContentProps = {
  /** File name inside `src/content` */
  file: string;
  className?: string;
};

/**
 * Renders trusted static HTML migrated from the original pages.
 * Layout chrome (header/footer) lives in React components.
 */
export function HtmlContent({ file, className }: HtmlContentProps) {
  const fullPath = path.join(process.cwd(), "src/content", file);
  const html = fs.readFileSync(fullPath, "utf8");
  return (
    <div
      className={className}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
