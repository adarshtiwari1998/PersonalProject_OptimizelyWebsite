import React from 'react';
import { createComponent } from '@lit/react';
import { CMSContentBlock } from '../components/lit/cms-content-block';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Save, Eye } from "lucide-react";

const CMSContentBlockLit = createComponent({
  tagName: 'cms-content-block',
  elementClass: CMSContentBlock,
  react: React,
});

//todo: remove mock functionality
const contentBlocks = [
  {
    blockType: "Hero Block",
    content: "Enterprise-grade CMS with powerful personalization and A/B testing capabilities built on Lit web components."
  },
  {
    blockType: "Article List",
    content: "Dynamic content blocks that adapt to user preferences and behavior patterns for enhanced engagement."
  },
  {
    blockType: "Media Gallery",
    content: "Responsive image galleries with DAM integration for seamless asset management and delivery."
  },
  {
    blockType: "Call to Action",
    content: "Conversion-optimized CTAs with A/B testing support and personalization based on audience segments."
  }
];

export default function CMSDemo() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">CMS Content Builder</h1>
            <p className="text-muted-foreground">Create and manage custom content types and blocks</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2" data-testid="button-preview">
              <Eye className="h-4 w-4" />
              Preview
            </Button>
            <Button variant="default" size="sm" className="gap-2" data-testid="button-save">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Page Content</CardTitle>
                <CardDescription>Drag and drop blocks to arrange your content</CardDescription>
              </CardHeader>
              <CardContent>
                {contentBlocks.map((block, index) => (
                  <CMSContentBlockLit
                    key={index}
                    blockType={block.blockType}
                    content={block.content}
                  />
                ))}
                <Button 
                  variant="outline" 
                  className="w-full gap-2 mt-4"
                  data-testid="button-add-block"
                >
                  <Plus className="h-4 w-4" />
                  Add Content Block
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Content Types</CardTitle>
                <CardDescription>Customize your content structure</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {["Article", "Landing Page", "Product Page", "Campaign Page"].map((type, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-4 py-3 rounded-md border border-border bg-card hover-elevate active-elevate-2 transition-all"
                    data-testid={`button-content-type-${index}`}
                  >
                    <div className="font-medium text-foreground">{type}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {index === 0 ? "Blog posts and news" : index === 1 ? "Marketing pages" : index === 2 ? "E-commerce" : "Promotional content"}
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Integration</CardTitle>
                <CardDescription>Content Delivery API status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">CMS API</span>
                  <span className="text-xs font-medium text-chart-3">● Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">CMP API</span>
                  <span className="text-xs font-medium text-chart-3">● Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">DAM API</span>
                  <span className="text-xs font-medium text-chart-3">● Connected</span>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="text-xs text-muted-foreground">Last sync: 2 minutes ago</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
