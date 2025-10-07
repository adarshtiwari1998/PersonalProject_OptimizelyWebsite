import React from 'react';
import { createComponent } from '@lit/react';
import { BlogArticleCard as BlogArticleCardWC } from '../lit/blog-article-card';
import heroImage from '@assets/stock_images/abstract_technology__e552419b.jpg';

const BlogArticleCardLit = createComponent({
  tagName: 'blog-article-card',
  elementClass: BlogArticleCardWC,
  react: React,
});

export default function BlogArticleCardExample() {
  return (
    <div className="p-6 bg-background">
      <BlogArticleCardLit
        image={heroImage}
        category="CMS Integration"
        title="Building Scalable Content Delivery with Optimizely"
        excerpt="Learn how to leverage Optimizely's Content Delivery API to create headless CMS solutions that scale with your business needs."
        author="Sarah Johnson"
        readTime="8 min read"
      />
    </div>
  );
}
