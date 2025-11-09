import { useState } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { TagFilter } from "@/components/TagFilter";
import { PostCard } from "@/components/PostCard";
import { EmptyState } from "@/components/EmptyState";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const mockPosts = [
    {
      id: "1",
      title: "Understanding React Server Components",
      excerpt: "A deep dive into React Server Components and how they're changing the way we build React applications. Learn about the benefits, trade-offs, and when to use them in your projects.",
      tags: ["react", "javascript", "web-development"],
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      readingTime: 7
    },
    {
      id: "2",
      title: "TypeScript Best Practices for 2024",
      excerpt: "Essential TypeScript patterns and practices to write safer, more maintainable code. Covering generics, utility types, and advanced typing techniques.",
      tags: ["typescript", "javascript", "best-practices"],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      readingTime: 5
    },
    {
      id: "3",
      title: "Building a CLI Tool with Node.js",
      excerpt: "Step-by-step guide to creating a professional command-line interface tool using Node.js. We'll cover argument parsing, color output, and distribution.",
      tags: ["nodejs", "javascript", "cli"],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      readingTime: 10
    },
    {
      id: "4",
      title: "CSS Grid vs Flexbox: When to Use What",
      excerpt: "Understanding the differences between CSS Grid and Flexbox, and choosing the right layout system for your design needs. Includes practical examples.",
      tags: ["css", "web-development", "frontend"],
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      readingTime: 6
    },
    {
      id: "5",
      title: "PostgreSQL Performance Optimization Tips",
      excerpt: "Learn how to optimize your PostgreSQL queries and database schema for better performance. Covering indexes, query planning, and common pitfalls.",
      tags: ["postgresql", "database", "performance"],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      readingTime: 8
    },
    {
      id: "6",
      title: "Introduction to Web Accessibility",
      excerpt: "Making the web accessible to everyone. Learn about ARIA, semantic HTML, keyboard navigation, and testing for accessibility compliance.",
      tags: ["accessibility", "web-development", "a11y"],
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      readingTime: 9
    }
  ];

  const mockUser = {
    name: "Alex Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex"
  };

  const allTags = Array.from(
    new Set(mockPosts.flatMap((post) => post.tags))
  ).sort();

  const filteredPosts = mockPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags = selectedTags.length === 0 || 
      selectedTags.some((tag) => post.tags.includes(tag));
    return matchesSearch && matchesTags;
  });

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen">
      <Header
        user={mockUser}
        onSignIn={() => console.log("Sign in")}
        onSignOut={() => console.log("Sign out")}
      />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8 space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">Your Tech Journal</h1>
            <p className="text-muted-foreground">
              Document your learning journey, one post at a time
            </p>
          </div>
          
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
          />
          
          <TagFilter
            tags={allTags}
            selectedTags={selectedTags}
            onTagToggle={handleTagToggle}
            onClearAll={() => setSelectedTags([])}
          />
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} {...post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title={searchQuery || selectedTags.length > 0 ? "No posts found" : "No posts yet"}
            description={
              searchQuery || selectedTags.length > 0
                ? "Try adjusting your search or filter criteria"
                : "Start your tech journal by creating your first post"
            }
            actionLabel={searchQuery || selectedTags.length > 0 ? undefined : "Create First Post"}
            onAction={() => setLocation("/new")}
          />
        )}
      </main>
    </div>
  );
}
