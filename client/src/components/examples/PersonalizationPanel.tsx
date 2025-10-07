import React from 'react';
import { createComponent } from '@lit/react';
import { PersonalizationPanel as PersonalizationPanelWC } from '../lit/personalization-panel';

const PersonalizationPanelLit = createComponent({
  tagName: 'personalization-panel',
  elementClass: PersonalizationPanelWC,
  react: React,
});

export default function PersonalizationPanelExample() {
  return (
    <div className="p-6 bg-background">
      <PersonalizationPanelLit />
    </div>
  );
}
