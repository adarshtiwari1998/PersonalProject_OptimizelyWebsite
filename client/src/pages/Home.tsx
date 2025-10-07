import React from 'react';
import { createComponent } from '@lit/react';
import { BlogArticleCard } from '../components/lit/blog-article-card';
import heroImage1 from '@assets/stock_images/abstract_technology__e552419b.jpg';
import heroImage2 from '@assets/stock_images/abstract_technology__b89c2492.jpg';
import heroImage3 from '@assets/stock_images/abstract_technology__156d5271.jpg';

const BlogArticleCardLit = createComponent({
  tagName: 'blog-article-card',
  elementClass: BlogArticleCard,
  react: React,
});

//todo: remove mock functionality
const mockArticles = [
  {
    image: heroImage1,
    category: "CMS Integration",
    title: "Building Scalable Content Delivery with Optimizely",
    excerpt: "Learn how to leverage Optimizely's Content Delivery API to create headless CMS solutions that scale with your business needs.",
    author: "Sarah Johnson",
    readTime: "8 min read"
  },
  {
    image: heroImage2,
    category: "Personalization",
    title: "Advanced Personalization Strategies Using CMP",
    excerpt: "Discover how to implement dynamic content personalization with Optimizely's Content Marketing Platform for better engagement.",
    author: "Michael Chen",
    readTime: "6 min read"
  },
  {
    image: heroImage3,
    category: "A/B Testing",
    title: "Data-Driven Optimization with Lit Components",
    excerpt: "Implement robust A/B testing workflows using Lit web components to make informed decisions about your content strategy.",
    author: "Emma Davis",
    readTime: "10 min read"
  },
  {
    image: heroImage1,
    category: "Web Components",
    title: "Lit Framework: The Future of Component Architecture",
    excerpt: "Explore why Lit is becoming the go-to framework for building reusable web components in enterprise applications.",
    author: "David Kumar",
    readTime: "7 min read"
  },
  {
    image: heroImage2,
    category: "Workflow",
    title: "Streamlining Content Publishing Workflows",
    excerpt: "Optimize your content publishing process with automated workflows and approval systems in Optimizely CMP.",
    author: "Lisa Anderson",
    readTime: "5 min read"
  },
  {
    image: heroImage3,
    category: "DevOps",
    title: "CI/CD Pipelines for CMS Deployments",
    excerpt: "Set up Azure DevOps pipelines to automate your Optimizely CMS deployments and ensure consistent releases.",
    author: "James Wilson",
    readTime: "12 min read"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage1} 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-95 dark:opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Enterprise Blog Platform
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 drop-shadow-md max-w-2xl mx-auto">
            Demonstrating Optimizely CMS patterns, Lit web components, CMP integration, personalization, and A/B testing capabilities
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground border border-primary-border rounded-md font-medium hover-elevate active-elevate-2 backdrop-blur-sm">
              Explore Features
            </button>
            <button className="px-6 py-3 bg-white/10 text-white border border-white/20 rounded-md font-medium hover-elevate active-elevate-2 backdrop-blur-md">
              View Documentation
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-3">Latest Articles</h2>
          <p className="text-muted-foreground">Insights on CMS, personalization, and modern web development</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockArticles.map((article, index) => (
            <BlogArticleCardLit
              key={index}
              image={article.image}
              category={article.category}
              title={article.title}
              excerpt={article.excerpt}
              author={article.author}
              readTime={article.readTime}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
