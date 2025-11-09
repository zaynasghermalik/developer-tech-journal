import { useRoute, useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, Edit, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { formatDistanceToNow } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function PostView() {
  const [, params] = useRoute("/post/:id");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const mockPost = {
    id: params?.id || "1",
    title: "Understanding React Server Components",
    content: `# Understanding React Server Components

React Server Components represent a fundamental shift in how we think about building React applications. They allow us to write components that run exclusively on the server, providing several key benefits.

## Key Benefits

1. **Zero Bundle Size**: Server Components don't add to your client bundle
2. **Direct Database Access**: Access your database directly without an API layer
3. **Automatic Code Splitting**: Each Server Component is automatically code-split

## How They Work

Server Components are rendered on the server and sent to the client as a serialized format. The client then reconstructs the UI without running the component code.

\`\`\`javascript
// ServerComponent.jsx (runs on server)
async function ServerComponent() {
  const data = await db.posts.findMany();
  return (
    <div>
      {data.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
\`\`\`

## When to Use Them

- **Data fetching**: Components that primarily fetch and display data
- **Heavy dependencies**: When you have large libraries only needed for rendering
- **Sensitive operations**: Operations that should never run on the client

## Conclusion

React Server Components are a powerful tool that can significantly improve your application's performance and developer experience. Start experimenting with them in your next project!`,
    tags: ["react", "javascript", "web-development"],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    readingTime: 7,
    author: {
      name: "Alex Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex"
    }
  };

  const mockUser = {
    name: "Alex Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex"
  };

  const isAuthor = mockUser.name === mockPost.author.name;

  const handleEdit = () => {
    console.log("Edit post:", mockPost.id);
    toast({
      title: "Opening editor...",
      description: "Redirecting to edit page"
    });
  };

  const handleDelete = () => {
    console.log("Delete post:", mockPost.id);
    toast({
      title: "Post deleted",
      description: "Your post has been deleted successfully"
    });
    setLocation("/");
  };

  return (
    <div className="min-h-screen">
      <Header
        user={mockUser}
        onSignIn={() => console.log("Sign in")}
        onSignOut={() => console.log("Sign out")}
      />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="mb-6"
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to posts
        </Button>

        <article>
          <header className="mb-8 space-y-4">
            <h1 className="text-4xl font-bold leading-tight" data-testid="text-post-title">
              {mockPost.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{formatDistanceToNow(mockPost.createdAt, { addSuffix: true })}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{mockPost.readingTime} min read</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {mockPost.tags.map((tag) => (
                <Badge key={tag} variant="secondary" data-testid={`badge-tag-${tag}`}>
                  {tag}
                </Badge>
              ))}
            </div>

            {isAuthor && (
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" size="sm" onClick={handleEdit} data-testid="button-edit">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" size="sm" data-testid="button-delete">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete this post?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your post.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </header>

          <div className="prose prose-slate dark:prose-invert max-w-none" data-testid="div-post-content">
            <ReactMarkdown>{mockPost.content}</ReactMarkdown>
          </div>
        </article>
      </main>
    </div>
  );
}
