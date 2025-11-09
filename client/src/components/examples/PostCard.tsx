import { PostCard } from "../PostCard";
import { ThemeProvider } from "../ThemeProvider";

export default function PostCardExample() {
  return (
    <ThemeProvider>
      <div className="p-8 max-w-md">
        <PostCard
          id="1"
          title="Building a React Component Library with TypeScript"
          excerpt="Learn how to create reusable, type-safe React components that scale with your application. We'll cover best practices, testing strategies, and documentation."
          tags={["react", "typescript", "components"]}
          createdAt={new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)}
          readingTime={5}
        />
      </div>
    </ThemeProvider>
  );
}
