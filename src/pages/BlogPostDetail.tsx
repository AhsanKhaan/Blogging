import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import ThemeToggle from "@/components/ThemeToggle";
import BlogCard from "@/components/BlogCard";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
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
    readTime: "5 min read",
    content: `
      <p>The financial services industry is undergoing a radical transformation, driven by technological innovations that are fundamentally changing how we interact with money. From artificial intelligence to blockchain technology, these advancements are not just improving existing services—they're creating entirely new possibilities.</p>

      <h2>The Rise of AI in Banking</h2>
      <p>Artificial intelligence has moved beyond being a buzzword to become an essential tool in modern banking. Machine learning algorithms are now capable of detecting fraudulent transactions in real-time, analyzing spending patterns to provide personalized financial advice, and even predicting market trends with unprecedented accuracy.</p>

      <p>Banks are implementing AI-powered chatbots that can handle customer inquiries 24/7, reducing wait times and improving customer satisfaction. These systems learn from each interaction, continuously improving their ability to understand and respond to customer needs.</p>

      <h2>Blockchain and Decentralization</h2>
      <p>Blockchain technology is revolutionizing how we think about financial transactions. By creating a decentralized, transparent ledger of transactions, blockchain eliminates the need for intermediaries, reducing costs and increasing transaction speed.</p>

      <p>Smart contracts—self-executing contracts with the terms directly written into code—are automating complex financial agreements, from loans to insurance claims. This automation not only reduces processing time but also minimizes the potential for human error.</p>

      <h2>The Open Banking Movement</h2>
      <p>Open banking is democratizing financial services by allowing third-party developers to build applications and services around financial institutions. This creates a more competitive marketplace, driving innovation and giving consumers more control over their financial data.</p>

      <h2>What This Means for Consumers</h2>
      <p>For everyday consumers, these technological advances translate into more convenient, personalized, and secure banking experiences. Whether it's instant international money transfers, AI-powered investment advice, or seamless integration between financial services, the future of banking is about putting control back in the hands of users.</p>

      <p>As we move forward, the institutions that embrace these technologies while maintaining a focus on security and user experience will be the ones that thrive in this new digital landscape.</p>
    `
  },
  {
    id: 2,
    image: blog2,
    category: "Finance",
    title: "Understanding Cryptocurrency: A Beginner's Guide",
    excerpt: "Learn the basics of cryptocurrency, from Bitcoin to DeFi, and how digital currencies are revolutionizing global transactions.",
    date: "Nov 5, 2025",
    readTime: "8 min read",
    content: `
      <p>Cryptocurrency has evolved from a niche technology interest to a mainstream financial phenomenon. Understanding how it works is becoming increasingly important in our digital economy.</p>

      <h2>What is Cryptocurrency?</h2>
      <p>At its core, cryptocurrency is a digital or virtual currency that uses cryptography for security. Unlike traditional currencies issued by governments, cryptocurrencies operate on decentralized networks based on blockchain technology.</p>

      <h2>Bitcoin and Beyond</h2>
      <p>Bitcoin, created in 2009, was the first cryptocurrency and remains the most well-known. However, thousands of alternative cryptocurrencies (altcoins) have since emerged, each with unique features and use cases.</p>

      <p>The cryptocurrency market continues to evolve, offering new opportunities and challenges for investors and users alike.</p>
    `
  },
  {
    id: 3,
    image: blog3,
    category: "Innovation",
    title: "Building Better Financial Habits in the Digital Age",
    excerpt: "Explore practical strategies to manage your money effectively using modern fintech tools and smart budgeting techniques.",
    date: "Nov 2, 2025",
    readTime: "6 min read",
    content: `
      <p>In today's fast-paced digital world, managing personal finances has become both easier and more challenging. With countless apps and tools at our fingertips, building sustainable financial habits requires discipline and the right strategies.</p>

      <h2>The Power of Automation</h2>
      <p>Modern banking apps allow you to automate savings, investments, and bill payments. By setting up automatic transfers to savings accounts or investment portfolios, you remove the temptation to spend and ensure consistent progress toward your financial goals.</p>

      <h2>Smart Budgeting Tools</h2>
      <p>Digital budgeting tools provide real-time insights into your spending patterns, helping you identify areas where you can cut back and save more effectively.</p>
    `
  },
  {
    id: 4,
    image: blog4,
    category: "Business",
    title: "How Modern Companies Are Transforming Payments",
    excerpt: "A deep dive into how businesses are adopting innovative payment solutions to improve customer experience and operational efficiency.",
    date: "Oct 30, 2025",
    readTime: "7 min read",
    content: `
      <p>Payment processing has come a long way from cash registers and credit card terminals. Today's businesses are leveraging cutting-edge technology to create seamless, secure, and efficient payment experiences.</p>

      <h2>Contactless and Mobile Payments</h2>
      <p>The rise of contactless payment methods and mobile wallets has transformed the checkout experience. Customers can now complete transactions with a simple tap or scan, reducing wait times and improving satisfaction.</p>

      <h2>Subscription-Based Models</h2>
      <p>Many companies are moving to subscription-based payment models, providing predictable revenue streams and building long-term customer relationships.</p>
    `
  },
  {
    id: 5,
    image: blog5,
    category: "Security",
    title: "Protecting Your Digital Assets: Essential Security Tips",
    excerpt: "Stay safe online with these crucial cybersecurity practices for managing your digital finances and personal information.",
    date: "Oct 27, 2025",
    readTime: "5 min read",
    content: `
      <p>As our financial lives become increasingly digital, protecting our assets and personal information has never been more critical. Cybersecurity isn't just for IT professionals—it's a responsibility we all share.</p>

      <h2>Strong Authentication</h2>
      <p>Use strong, unique passwords for each of your accounts, and enable two-factor authentication wherever possible. Password managers can help you maintain security without the hassle of remembering dozens of complex passwords.</p>

      <h2>Stay Vigilant</h2>
      <p>Be cautious of phishing attempts, suspicious emails, and unsolicited requests for personal information. Legitimate financial institutions will never ask for sensitive information via email or text.</p>
    `
  },
  {
    id: 6,
    image: blog6,
    category: "Technology",
    title: "The Rise of Open Banking and What It Means for You",
    excerpt: "Understand how open banking APIs are creating new opportunities for financial innovation and consumer empowerment.",
    date: "Oct 24, 2025",
    readTime: "9 min read",
    content: `
      <p>Open banking is revolutionizing the financial services industry by breaking down traditional barriers and creating a more competitive, innovative marketplace.</p>

      <h2>What is Open Banking?</h2>
      <p>Open banking allows third-party financial service providers to access consumer banking data through APIs, with the consumer's consent. This enables the development of new applications and services that can aggregate financial information from multiple sources.</p>

      <h2>Benefits for Consumers</h2>
      <p>Open banking puts consumers in control of their financial data, allowing them to choose services that best meet their needs. It also promotes competition, often resulting in better rates and more innovative products.</p>
    `
  },
  {
    id: 7,
    image: blog7,
    category: "Finance",
    title: "Mobile Banking Revolution: Apps Changing How We Pay",
    excerpt: "Explore how mobile banking applications are transforming everyday transactions and making financial services more accessible.",
    date: "Oct 21, 2025",
    readTime: "6 min read",
    content: `
      <p>Mobile banking has transformed from a convenience to a necessity, with millions of users worldwide managing their finances entirely through smartphone apps.</p>

      <h2>Accessibility and Convenience</h2>
      <p>Mobile banking apps provide 24/7 access to financial services, eliminating the need to visit physical branches for most transactions. Users can check balances, transfer money, pay bills, and even apply for loans—all from their smartphones.</p>

      <h2>The Future is Mobile</h2>
      <p>As technology continues to evolve, mobile banking will become even more integrated into our daily lives, offering increasingly sophisticated features and services.</p>
    `
  },
  {
    id: 8,
    image: blog8,
    category: "Technology",
    title: "Cloud Computing in Financial Services: A New Era",
    excerpt: "How cloud technology is enabling financial institutions to scale rapidly and deliver better services to customers.",
    date: "Oct 18, 2025",
    readTime: "7 min read",
    content: `
      <p>Cloud computing is transforming the financial services industry, enabling institutions to scale operations, reduce costs, and innovate faster than ever before.</p>

      <h2>Scalability and Flexibility</h2>
      <p>Cloud infrastructure allows financial institutions to scale their operations up or down based on demand, ensuring optimal resource utilization and cost efficiency.</p>

      <h2>Enhanced Security</h2>
      <p>Modern cloud providers offer enterprise-grade security features, often exceeding what individual institutions could implement on their own.</p>
    `
  },
  {
    id: 9,
    image: blog9,
    category: "Innovation",
    title: "AI and Machine Learning in Modern Finance",
    excerpt: "Discover how artificial intelligence is revolutionizing everything from fraud detection to personalized financial advice.",
    date: "Oct 15, 2025",
    readTime: "8 min read",
    content: `
      <p>Artificial intelligence and machine learning are no longer futuristic concepts—they're actively reshaping the financial services landscape, making systems smarter, faster, and more secure.</p>

      <h2>Fraud Detection and Prevention</h2>
      <p>AI algorithms can analyze millions of transactions in real-time, identifying suspicious patterns and preventing fraud before it occurs. These systems learn continuously, adapting to new fraud tactics as they emerge.</p>

      <h2>Personalized Financial Services</h2>
      <p>Machine learning enables financial institutions to provide highly personalized recommendations and services based on individual user behavior and preferences.</p>
    `
  },
  {
    id: 10,
    image: blog10,
    category: "Business",
    title: "Global Payments: Breaking Down International Barriers",
    excerpt: "Learn how new technologies are making cross-border payments faster, cheaper, and more accessible for businesses and individuals.",
    date: "Oct 12, 2025",
    readTime: "6 min read",
    content: `
      <p>International payments have historically been slow, expensive, and complicated. New technologies are changing that, making it easier than ever to send and receive money across borders.</p>

      <h2>Real-Time Cross-Border Transfers</h2>
      <p>Modern payment systems can process international transfers in minutes rather than days, using blockchain technology and innovative payment networks to bypass traditional correspondent banking systems.</p>

      <h2>Lower Costs</h2>
      <p>By eliminating intermediaries and streamlining processes, new payment technologies are significantly reducing the cost of international money transfers.</p>
    `
  }
];

const BlogPostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const post = allBlogPosts.find(p => p.id === Number(id));
  
  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Button onClick={() => navigate("/")}>Back to Blog</Button>
        </div>
      </div>
    );
  }

  const relatedPosts = allBlogPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/")}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <article className="container mx-auto px-4 -mt-32 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Article Header */}
          <div className="bg-card rounded-lg p-8 md:p-12 shadow-2xl border border-border mb-8">
            <Badge variant="secondary" className="mb-4">
              {post.category}
            </Badge>
            
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
              <Button variant="ghost" size="sm" className="ml-auto">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
            
            <Separator className="my-6" />
            
            <div 
              className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-foreground/90 prose-strong:text-foreground prose-a:text-primary hover:prose-a:text-primary/80"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-16 mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-8">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map((relatedPost) => (
                  <BlogCard key={relatedPost.id} {...relatedPost} />
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Modern Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default BlogPostDetail;
