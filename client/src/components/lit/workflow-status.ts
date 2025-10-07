import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

interface WorkflowStage {
  id: string;
  name: string;
  status: 'completed' | 'active' | 'pending';
  timestamp?: string;
}

@customElement('workflow-status')
export class WorkflowStatus extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .container {
      background: hsl(var(--card));
      border: 1px solid hsl(var(--card-border));
      border-radius: 0.5625rem;
      padding: 1.5rem;
    }

    .title {
      font-size: 1.125rem;
      font-weight: 600;
      color: hsl(var(--foreground));
      margin-bottom: 1.5rem;
    }

    .pipeline {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 2rem;
      overflow-x: auto;
      padding-bottom: 0.5rem;
    }

    .stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      flex: 1;
      min-width: 100px;
    }

    .stage-dot {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 0.875rem;
      border: 3px solid;
      transition: all 0.3s;
    }

    .stage.completed .stage-dot {
      background: hsl(var(--chart-3));
      border-color: hsl(var(--chart-3));
      color: white;
    }

    .stage.active .stage-dot {
      background: hsl(var(--primary));
      border-color: hsl(var(--primary));
      color: white;
      transform: scale(1.15);
      box-shadow: 0 0 0 4px hsl(var(--primary) / 0.2);
    }

    .stage.pending .stage-dot {
      background: hsl(var(--background));
      border-color: hsl(var(--muted));
      color: hsl(var(--muted-foreground));
    }

    .stage-name {
      font-size: 0.75rem;
      font-weight: 500;
      text-align: center;
      color: hsl(var(--foreground));
    }

    .stage.pending .stage-name {
      color: hsl(var(--muted-foreground));
    }

    .connector {
      flex: 1;
      height: 3px;
      background: hsl(var(--muted));
      margin-bottom: 2rem;
    }

    .connector.completed {
      background: hsl(var(--chart-3));
    }

    .actions {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .action-btn {
      padding: 0.625rem 1.25rem;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 500;
      border: none;
      cursor: pointer;
      transition: all 0.2s;
    }

    .action-btn.primary {
      background: hsl(var(--primary));
      color: hsl(var(--primary-foreground));
      border: 1px solid var(--primary-border);
    }

    .action-btn.secondary {
      background: hsl(var(--secondary));
      color: hsl(var(--secondary-foreground));
      border: 1px solid hsl(var(--border));
    }

    .action-btn.danger {
      background: hsl(var(--destructive));
      color: hsl(var(--destructive-foreground));
      border: 1px solid var(--destructive-border);
    }

    .action-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .timeline {
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid hsl(var(--border));
    }

    .timeline-title {
      font-size: 0.875rem;
      font-weight: 600;
      color: hsl(var(--foreground));
      margin-bottom: 1rem;
    }

    .timeline-item {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
      position: relative;
      padding-left: 1.5rem;
    }

    .timeline-item::before {
      content: '';
      position: absolute;
      left: 4px;
      top: 8px;
      width: 8px;
      height: 8px;
      background: hsl(var(--primary));
      border-radius: 50%;
    }

    .timeline-content {
      flex: 1;
    }

    .timeline-text {
      font-size: 0.875rem;
      color: hsl(var(--foreground));
      margin-bottom: 0.25rem;
    }

    .timeline-time {
      font-size: 0.75rem;
      color: hsl(var(--muted-foreground));
    }
  `;

  @property({ type: Array }) stages: WorkflowStage[] = [
    { id: '1', name: 'Draft', status: 'completed', timestamp: '2 days ago' },
    { id: '2', name: 'Review', status: 'completed', timestamp: '1 day ago' },
    { id: '3', name: 'Approval', status: 'active', timestamp: 'Now' },
    { id: '4', name: 'Scheduled', status: 'pending' },
    { id: '5', name: 'Published', status: 'pending' }
  ];

  private handleAction(action: string) {
    console.log('Workflow action:', action);
    this.dispatchEvent(new CustomEvent('workflow-action', {
      bubbles: true,
      composed: true,
      detail: { action }
    }));
  }

  render() {
    const activeStage = this.stages.find(s => s.status === 'active');
    
    return html`
      <div class="container">
        <h3 class="title">Content Publishing Workflow</h3>
        
        <div class="pipeline">
          ${this.stages.map((stage, index) => html`
            <div class="stage ${stage.status}">
              <div class="stage-dot">
                ${stage.status === 'completed' ? '✓' : index + 1}
              </div>
              <span class="stage-name">${stage.name}</span>
            </div>
            ${index < this.stages.length - 1 ? html`
              <div class="connector ${stage.status === 'completed' ? 'completed' : ''}"></div>
            ` : ''}
          `)}
        </div>

        <div class="actions">
          <button class="action-btn primary" @click=${() => this.handleAction('approve')}>
            ✓ Approve
          </button>
          <button class="action-btn secondary" @click=${() => this.handleAction('request-changes')}>
            ↺ Request Changes
          </button>
          <button class="action-btn danger" @click=${() => this.handleAction('reject')}>
            ✕ Reject
          </button>
        </div>

        <div class="timeline">
          <div class="timeline-title">Activity Timeline</div>
          <div class="timeline-item">
            <div class="timeline-content">
              <div class="timeline-text">Content submitted for review</div>
              <div class="timeline-time">2 days ago by John Smith</div>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-content">
              <div class="timeline-text">Legal review completed</div>
              <div class="timeline-time">1 day ago by Sarah Johnson</div>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-content">
              <div class="timeline-text">Awaiting final approval</div>
              <div class="timeline-time">Now - ${activeStage?.name || 'Unknown'} stage</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}
