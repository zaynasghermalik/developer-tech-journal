import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BookOpen, Code, Search, Tag } from "lucide-react";
import { SiGithub } from "react-icons/si";

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Header
        user={null}
        onSignIn={() => window.location.href = "/api/login"}
      />
      
      <main className="container mx-auto px-4 py-16 max-w-6xl">
        <section className="text-center mb-16">
          <div className="inline-flex items-center justify-center rounded-full bg-primary/10 px-4 py-1.5 mb-6">
            <BookOpen className="h-4 w-4 text-primary mr-2" />
            <span className="text-sm font-medium text-primary">For Developers</span>
          </div>
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Your Personal Tech Journal
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Document your coding journey, share knowledge, and build a portfolio of your technical learnings.
            Write in Markdown, organize with tags, and grow as a developer.
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = "/api/login"}
            data-testid="button-get-started"
          >
            <SiGithub className="h-5 w-5 mr-2" />
            Sign in with GitHub to Get Started
          </Button>
        </section>

        <section className="grid md:grid-cols-2 gap-6 mb-16">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Code className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Markdown Editor</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Write your posts in Markdown with live preview. Perfect for code snippets, technical documentation, and formatted content.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Tag className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Smart Organization</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Tag your posts by topic, technology, or category. Easily find and filter your content as your journal grows.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Search className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Powerful Search</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Quickly find any post with full-text search across titles and content. Filter by tags for precise results.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-lg bg-primary/10 p-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Clean Interface</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Distraction-free writing experience with dark/light themes. Focus on what matters: your learning journey.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="text-center bg-muted rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Start Documenting Today</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join developers who are building their knowledge base, one post at a time.
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = "/api/login"}
            data-testid="button-cta"
          >
            <SiGithub className="h-5 w-5 mr-2" />
            Sign in with GitHub
          </Button>
        </section>
      </main>
    </div>
  );
}
