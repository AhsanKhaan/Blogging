import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface BlogCardProps {
  id: number;
  image: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  animationDelay?: string;
}

const BlogCard = ({ id, image, category, title, excerpt, date, readTime, animationDelay }: BlogCardProps) => {
  return (
    <Card
      className={`group overflow-hidden border-border bg-card transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20 opacity-0 animate-fade-in-up ${animationDelay || ''}`}
    >
      <Link to={`/blog/${id}`} className="block">
        <div className="relative overflow-hidden aspect-video">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-background/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-6 space-y-4">
          <Badge variant="secondary" className="text-xs font-medium">
            {category}
          </Badge>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{readTime}</span>
              </div>
            </div>
          </div>
          <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2">
            {title}
          </h3>

          <p className="text-muted-foreground text-sm line-clamp-3">
            {excerpt}
          </p>

          <div className="flex items-center justify-center pt-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-primary hover:text-primary hover:bg-primary/10 transition-all group/btn"
            >
              Read More
              <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          </div>

        </div>
      </Link>
    </Card>
  );
};

export default BlogCard;
