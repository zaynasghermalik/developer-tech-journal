import { useState } from "react";
import { SearchBar } from "../SearchBar";
import { ThemeProvider } from "../ThemeProvider";

export default function SearchBarExample() {
  const [value, setValue] = useState("");

  return (
    <ThemeProvider>
      <div className="p-8 max-w-md">
        <SearchBar value={value} onChange={setValue} />
        {value && (
          <p className="mt-4 text-sm text-muted-foreground">
            Searching for: {value}
          </p>
        )}
      </div>
    </ThemeProvider>
  );
}
