import { useState } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { MarkdownEditor } from "@/components/MarkdownEditor";
import { TagInput } from "@/components/TagInput";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function NewPost() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const mockUser = {
    name: "Alex Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex"
  };

  const handlePublish = () => {
    if (!title.trim()) {
      toast({
        title: "Title required",
        description: "Please add a title to your post",
        variant: "destructive"
      });
      return;
    }
    if (!content.trim()) {
      toast({
        title: "Content required",
        description: "Please write some content for your post",
        variant: "destructive"
      });
      return;
    }

    console.log("Publishing post:", { title, content, tags });
    toast({
      title: "Post published!",
      description: "Your post has been published successfully"
    });
    setLocation("/");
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        user={mockUser}
        onSignIn={() => console.log("Sign in")}
        onSignOut={() => console.log("Sign out")}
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
              data-testid="button-discard"
            >
              Discard
            </Button>
            <Button onClick={handlePublish} data-testid="button-publish">
              Publish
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
