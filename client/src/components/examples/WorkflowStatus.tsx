import React from 'react';
import { createComponent } from '@lit/react';
import { WorkflowStatus as WorkflowStatusWC } from '../lit/workflow-status';

const WorkflowStatusLit = createComponent({
  tagName: 'workflow-status',
  elementClass: WorkflowStatusWC,
  react: React,
});

export default function WorkflowStatusExample() {
  return (
    <div className="p-6 bg-background">
      <WorkflowStatusLit />
    </div>
  );
}
