import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import readmeText from "../../README.md?raw";

export const MarkdownPage = () => {
  return (
    <div className="markdown-body">
      <Markdown remarkPlugins={[remarkGfm]}>{readmeText}</Markdown>
    </div>
  );
};
