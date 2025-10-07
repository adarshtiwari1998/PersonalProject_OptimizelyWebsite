import React from 'react';
import { createComponent } from '@lit/react';
import { CMSContentBlock as CMSContentBlockWC } from '../lit/cms-content-block';

const CMSContentBlockLit = createComponent({
  tagName: 'cms-content-block',
  elementClass: CMSContentBlockWC,
  react: React,
});

export default function CMSContentBlockExample() {
  return (
    <div className="p-6 bg-background">
      <CMSContentBlockLit
        blockType="Hero Block"
        content="Enterprise-grade CMS with powerful personalization and A/B testing capabilities built on Lit web components."
      />
      <CMSContentBlockLit
        blockType="Article List"
        content="Dynamic content blocks that adapt to user preferences and behavior patterns."
      />
    </div>
  );
}
