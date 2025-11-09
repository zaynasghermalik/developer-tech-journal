import { useState } from "react";
import { TagFilter } from "../TagFilter";
import { ThemeProvider } from "../ThemeProvider";

export default function TagFilterExample() {
  const allTags = ["react", "typescript", "nodejs", "python", "javascript", "css"];
  const [selectedTags, setSelectedTags] = useState<string[]>(["react", "typescript"]);

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <ThemeProvider>
      <div className="p-8">
        <TagFilter
          tags={allTags}
          selectedTags={selectedTags}
          onTagToggle={handleTagToggle}
          onClearAll={() => setSelectedTags([])}
        />
        <p className="mt-4 text-sm text-muted-foreground">
          Selected: {selectedTags.join(", ") || "None"}
        </p>
      </div>
    </ThemeProvider>
  );
}
