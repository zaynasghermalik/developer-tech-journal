import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/Header";
import { MarkdownEditor } from "@/components/MarkdownEditor";
import { TagInput } from "@/components/TagInput";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function NewPost() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, isLoading, toast]);

  const createMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("/api/posts", "POST", {
        title,
        content,
        tags,
      });
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      toast({
        title: "Post published!",
        description: "Your post has been published successfully",
      });
      setLocation("/");
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to publish post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePublish = () => {
    if (!title.trim()) {
      toast({
        title: "Title required",
        description: "Please add a title to your post",
        variant: "destructive",
      });
      return;
    }
    if (!content.trim()) {
      toast({
        title: "Content required",
        description: "Please write some content for your post",
        variant: "destructive",
      });
      return;
    }
    createMutation.mutate();
  };

  const handleDiscard = () => {
    if (title || content || tags.length > 0) {
      if (confirm("Are you sure? Your changes will be lost.")) {
        setLocation("/");
      }
    } else {
      setLocation("/");
    }
  };

  const displayName = user?.firstName || user?.email || "User";
  const displayAvatar = user?.profileImageUrl;

  if (isLoading) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        user={user ? { name: displayName, avatar: displayAvatar } : null}
        onSignIn={() => window.location.href = "/api/login"}
        onSignOut={() => window.location.href = "/api/logout"}
      />
      
      <main className="flex-1 container mx-auto px-4 py-6 max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleDiscard}
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleDiscard}
              disabled={createMutation.isPending}
              data-testid="button-discard"
            >
              Discard
            </Button>
            <Button
              onClick={handlePublish}
              disabled={createMutation.isPending}
              data-testid="button-publish"
            >
              {createMutation.isPending ? "Publishing..." : "Publish"}
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Give your post a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-2xl font-semibold border-0 px-0 focus-visible:ring-0"
              data-testid="input-title"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Tags</Label>
            <TagInput
              tags={tags}
              onChange={setTags}
            />
          </div>

          <div className="space-y-2">
            <Label>Content</Label>
            <MarkdownEditor
              value={content}
              onChange={setContent}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
