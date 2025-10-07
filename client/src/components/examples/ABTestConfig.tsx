import React from 'react';
import { createComponent } from '@lit/react';
import { ABTestConfig as ABTestConfigWC } from '../lit/ab-test-config';

const ABTestConfigLit = createComponent({
  tagName: 'ab-test-config',
  elementClass: ABTestConfigWC,
  react: React,
});

export default function ABTestConfigExample() {
  return (
    <div className="p-6 bg-background">
      <ABTestConfigLit testName="Hero CTA Optimization Test" />
    </div>
  );
}
