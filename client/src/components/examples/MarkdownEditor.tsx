import { useState } from "react";
import { MarkdownEditor } from "../MarkdownEditor";
import { ThemeProvider } from "../ThemeProvider";

export default function MarkdownEditorExample() {
  const [content, setContent] = useState("# Hello World\n\nThis is a **markdown** editor with *live* preview.\n\n```javascript\nconst greeting = 'Hello!';\n```");

  return (
    <ThemeProvider>
      <div className="p-8 h-screen">
        <MarkdownEditor value={content} onChange={setContent} />
      </div>
    </ThemeProvider>
  );
}
