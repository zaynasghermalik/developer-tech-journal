import { useState } from "react";
import { TagInput } from "../TagInput";
import { ThemeProvider } from "../ThemeProvider";

export default function TagInputExample() {
  const [tags, setTags] = useState<string[]>(["react", "typescript"]);

  return (
    <ThemeProvider>
      <div className="p-8 max-w-md">
        <TagInput tags={tags} onChange={setTags} />
        <p className="mt-4 text-sm text-muted-foreground">
          Tags: {tags.join(", ") || "None"}
        </p>
      </div>
    </ThemeProvider>
  );
}
