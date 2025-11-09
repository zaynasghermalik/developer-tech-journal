import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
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
import type { Post } from "@shared/schema";

export default function EditPost() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/post/:id/edit");
  const { user } = useAuth();
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const { data: post, isLoading } = useQuery<Post>({
    queryKey: ["/api/posts", params?.id],
    enabled: !!params?.id,
  });

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
      setTags(post.tags);
    }
  }, [post]);

  const updateMutation = useMutation({
    mutationFn: async () => {
      await apiRequest(`/api/posts/${params?.id}`, "PATCH", {
        title,
        content,
        tags,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts", params?.id] });
      toast({
        title: "Post updated!",
        description: "Your post has been updated successfully",
      });
      setLocation(`/post/${params?.id}`);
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
        description: "Failed to update post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleUpdate = () => {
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
    updateMutation.mutate();
  };

  const handleCancel = () => {
    if (
      title !== post?.title ||
      content !== post?.content ||
      JSON.stringify(tags) !== JSON.stringify(post?.tags)
    ) {
      if (confirm("Are you sure? Your changes will be lost.")) {
        setLocation(`/post/${params?.id}`);
      }
    } else {
      setLocation(`/post/${params?.id}`);
    }
  };

  const displayName = user?.firstName || user?.email || "User";
  const displayAvatar = user?.profileImageUrl;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Post not found</p>
      </div>
    );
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
            onClick={handleCancel}
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleCancel}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdate}
              disabled={updateMutation.isPending}
              data-testid="button-update"
            >
              {updateMutation.isPending ? "Updating..." : "Update"}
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
            <TagInput tags={tags} onChange={setTags} />
          </div>

          <div className="space-y-2">
            <Label>Content</Label>
            <MarkdownEditor value={content} onChange={setContent} />
          </div>
        </div>
      </main>
    </div>
  );
}
