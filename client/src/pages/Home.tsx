import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { TagFilter } from "@/components/TagFilter";
import { PostCard } from "@/components/PostCard";
import { EmptyState } from "@/components/EmptyState";
import { calculateReadingTime, getExcerpt } from "@/lib/postHelpers";
import type { Post } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const { data: posts = [], isLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });

  // Client-side filtering for better UX
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch = !searchQuery || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTags = selectedTags.length === 0 || 
        selectedTags.some((tag) => post.tags.includes(tag));
      return matchesSearch && matchesTags;
    });
  }, [posts, searchQuery, selectedTags]);

  const allTags = useMemo(() => {
    return Array.from(
      new Set(posts.flatMap((post) => post.tags))
    ).sort();
  }, [posts]);

  // Convert posts to card format
  const postCards = filteredPosts.map((post) => ({
    id: post.id,
    title: post.title,
    excerpt: getExcerpt(post.content),
    tags: post.tags,
    createdAt: new Date(post.createdAt),
    readingTime: calculateReadingTime(post.content),
  }));

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  // Temporarily use mock data for display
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

  const displayName = user?.firstName || user?.email || "User";
  const displayAvatar = user?.profileImageUrl;

  const displayPosts = postCards.length > 0 ? postCards : mockPosts;
  const displayTags = allTags.length > 0 ? allTags : Array.from(
    new Set(mockPosts.flatMap((post) => post.tags))
  ).sort();

  return (
    <div className="min-h-screen">
      <Header
        user={user ? { name: displayName, avatar: displayAvatar } : null}
        onSignIn={() => window.location.href = "/api/login"}
        onSignOut={() => window.location.href = "/api/logout"}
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
            tags={displayTags}
            selectedTags={selectedTags}
            onTagToggle={handleTagToggle}
            onClearAll={() => setSelectedTags([])}
          />
        </div>

        {isLoading ? (
          <div className="text-center py-16 text-muted-foreground">
            Loading posts...
          </div>
        ) : displayPosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {displayPosts.map((post) => (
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
