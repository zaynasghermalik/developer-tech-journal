import { Link } from "wouter";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface PostCardProps {
  id: string;
  title: string;
  excerpt: string;
  tags: string[];
  createdAt: Date;
  readingTime?: number;
}

export function PostCard({ id, title, excerpt, tags, createdAt, readingTime }: PostCardProps) {
  return (
    <Link href={`/post/${id}`}>
      <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer h-full" data-testid={`card-post-${id}`}>
        <CardHeader className="space-y-3">
          <h3 className="text-xl font-semibold line-clamp-2 leading-tight" data-testid={`text-post-title-${id}`}>
            {title}
          </h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDistanceToNow(createdAt, { addSuffix: true })}</span>
            </div>
            {readingTime && (
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{readingTime} min read</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground line-clamp-3 leading-relaxed">
            {excerpt}
          </p>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs" data-testid={`badge-tag-${tag}`}>
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
