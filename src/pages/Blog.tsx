import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Blog = () => {
  const posts = [
    {
      title: "10 Ways to Boost Your Immune System Naturally",
      excerpt: "Discover science-backed methods to strengthen your immune system and stay healthy year-round.",
      author: "Dr. Sarah Mitchell",
      date: "March 15, 2024",
      category: "Wellness",
      image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&h=500&fit=crop",
    },
    {
      title: "Understanding Heart Health: A Complete Guide",
      excerpt: "Learn about cardiovascular wellness, risk factors, and how to maintain a healthy heart.",
      author: "Dr. James Rodriguez",
      date: "March 12, 2024",
      category: "Cardiology",
      image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&h=500&fit=crop",
    },
    {
      title: "The Importance of Regular Health Checkups",
      excerpt: "Why preventive care matters and what to expect during your annual physical examination.",
      author: "Dr. Emily Chen",
      date: "March 10, 2024",
      category: "Preventive Care",
      image: "https://images.unsplash.com/photo-1551601651-bc60f254d532?w=800&h=500&fit=crop",
    },
    {
      title: "Mental Health: Breaking the Stigma",
      excerpt: "Understanding mental wellness and the importance of seeking help when needed.",
      author: "Dr. Michael Brown",
      date: "March 8, 2024",
      category: "Mental Health",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=500&fit=crop",
    },
    {
      title: "Nutrition Tips for a Healthier Lifestyle",
      excerpt: "Essential dietary guidelines and meal planning tips for optimal health and energy.",
      author: "Dr. Sarah Mitchell",
      date: "March 5, 2024",
      category: "Nutrition",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=500&fit=crop",
    },
    {
      title: "Exercise and Physical Activity Guidelines",
      excerpt: "How much exercise do you need? Expert recommendations for all age groups.",
      author: "Dr. James Rodriguez",
      date: "March 1, 2024",
      category: "Fitness",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=500&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Health <span className="text-primary">Tips & News</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Expert medical insights, wellness advice, and the latest healthcare information from our doctors
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card border-0 overflow-hidden h-full hover:shadow-glow transition-all group cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary text-white text-xs font-medium rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-heading font-semibold mb-3 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <Button variant="link" className="p-0 h-auto text-primary group-hover:gap-2 transition-all">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 text-center bg-gradient-primary max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Subscribe to Our Health Newsletter
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Get weekly health tips and medical insights delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg bg-white/90 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button size="lg" variant="secondary" className="px-8">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
