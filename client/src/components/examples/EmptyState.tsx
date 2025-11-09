import { EmptyState } from "../EmptyState";
import { ThemeProvider } from "../ThemeProvider";

export default function EmptyStateExample() {
  return (
    <ThemeProvider>
      <div className="p-8">
        <EmptyState
          title="No posts yet"
          description="Start documenting your tech journey by creating your first journal entry. Share your learnings, code snippets, and insights."
          actionLabel="Create First Post"
          onAction={() => console.log("Create post clicked")}
        />
      </div>
    </ThemeProvider>
  );
}
