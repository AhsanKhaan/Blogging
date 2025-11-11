import BlogCard from "@/components/BlogCard";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { useState } from "react";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";
import blog4 from "@/assets/blog-4.jpg";
import blog5 from "@/assets/blog-5.jpg";
import blog6 from "@/assets/blog-6.jpg";
import blog7 from "@/assets/blog-7.jpg";
import blog8 from "@/assets/blog-8.jpg";
import blog9 from "@/assets/blog-9.jpg";
import blog10 from "@/assets/blog-10.jpg";

const allBlogPosts = [
  {
    id: 1,
    image: blog1,
    category: "Technology",
    title: "The Future of Digital Banking: Trends to Watch in 2024",
    excerpt: "Discover how artificial intelligence and blockchain are reshaping the financial landscape and what it means for consumers worldwide.",
    date: "Nov 8, 2025",
    readTime: "5 min read"
  },
  {
    id: 2,
    image: blog2,
    category: "Finance",
    title: "Understanding Cryptocurrency: A Beginner's Guide",
    excerpt: "Learn the basics of cryptocurrency, from Bitcoin to DeFi, and how digital currencies are revolutionizing global transactions.",
    date: "Nov 5, 2025",
    readTime: "8 min read"
  },
  {
    id: 3,
    image: blog3,
    category: "Innovation",
    title: "Building Better Financial Habits in the Digital Age",
    excerpt: "Explore practical strategies to manage your money effectively using modern fintech tools and smart budgeting techniques.",
    date: "Nov 2, 2025",
    readTime: "6 min read"
  },
  {
    id: 4,
    image: blog4,
    category: "Business",
    title: "How Modern Companies Are Transforming Payments",
    excerpt: "A deep dive into how businesses are adopting innovative payment solutions to improve customer experience and operational efficiency.",
    date: "Oct 30, 2025",
    readTime: "7 min read"
  },
  {
    id: 5,
    image: blog5,
    category: "Security",
    title: "Protecting Your Digital Assets: Essential Security Tips",
    excerpt: "Stay safe online with these crucial cybersecurity practices for managing your digital finances and personal information.",
    date: "Oct 27, 2025",
    readTime: "5 min read"
  },
  {
    id: 6,
    image: blog6,
    category: "Technology",
    title: "The Rise of Open Banking and What It Means for You",
    excerpt: "Understand how open banking APIs are creating new opportunities for financial innovation and consumer empowerment.",
    date: "Oct 24, 2025",
    readTime: "9 min read"
  },
  {
    id: 7,
    image: blog7,
    category: "Finance",
    title: "Mobile Banking Revolution: Apps Changing How We Pay",
    excerpt: "Explore how mobile banking applications are transforming everyday transactions and making financial services more accessible.",
    date: "Oct 21, 2025",
    readTime: "6 min read"
  },
  {
    id: 8,
    image: blog8,
    category: "Technology",
    title: "Cloud Computing in Financial Services: A New Era",
    excerpt: "How cloud technology is enabling financial institutions to scale rapidly and deliver better services to customers.",
    date: "Oct 18, 2025",
    readTime: "7 min read"
  },
  {
    id: 9,
    image: blog9,
    category: "Innovation",
    title: "AI and Machine Learning in Modern Finance",
    excerpt: "Discover how artificial intelligence is revolutionizing everything from fraud detection to personalized financial advice.",
    date: "Oct 15, 2025",
    readTime: "8 min read"
  },
  {
    id: 10,
    image: blog10,
    category: "Business",
    title: "Global Payments: Breaking Down International Barriers",
    excerpt: "Learn how new technologies are making cross-border payments faster, cheaper, and more accessible for businesses and individuals.",
    date: "Oct 12, 2025",
    readTime: "6 min read"
  }
];

const categories = ["All", "Technology", "Finance", "Innovation", "Business", "Security"];

const Index = () => {
  const [visiblePosts, setVisiblePosts] = useState(10);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = selectedCategory === "All" 
    ? allBlogPosts 
    : allBlogPosts.filter(post => post.category === selectedCategory);

  const displayedPosts = filteredPosts.slice(0, visiblePosts);

  const animationDelays = [
    "",
    "animation-delay-100",
    "animation-delay-200",
    "animation-delay-300",
    "animation-delay-400",
    "animation-delay-500",
    "animation-delay-600"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Blog</h1>
            <div className="flex items-center gap-4">
              <nav className="hidden md:flex items-center gap-6">
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  All Posts
                </a>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Technology
                </a>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Finance
                </a>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Business
                </a>
              </nav>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Insights & Stories
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Discover the latest trends in technology, finance, and innovation
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto mt-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search articles..."
              className="pl-12 h-12 bg-card border-border focus-visible:ring-primary"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center pt-4">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "secondary"}
                className="cursor-pointer px-4 py-2 text-sm transition-all hover:scale-105"
                onClick={() => {
                  setSelectedCategory(category);
                  setVisiblePosts(10);
                }}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedPosts.map((post, index) => {
            // First 4 posts take 2 columns each (2 posts per row)
            // Remaining posts take 1 column each (3 posts per row)
            const isLargeCard = index < 4;
            const delayClass = animationDelays[index % animationDelays.length];
            
            return (
              <div 
                key={post.id} 
                className={isLargeCard ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <BlogCard {...post} animationDelay={delayClass} />
              </div>
            );
          })}
        </div>
        
        {/* Load More Button */}
        {visiblePosts < filteredPosts.length && (
          <div className="flex justify-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => setVisiblePosts(prev => Math.min(prev + 6, filteredPosts.length))}
              className="hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View More Articles
            </Button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Modern Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
