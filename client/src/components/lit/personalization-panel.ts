import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('personalization-panel')
export class PersonalizationPanel extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .panel {
      background: hsl(var(--card));
      border: 1px solid hsl(var(--card-border));
      border-radius: 0.5625rem;
      padding: 1.5rem;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .title {
      font-size: 1.125rem;
      font-weight: 600;
      color: hsl(var(--foreground));
    }

    .segment-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .chip {
      padding: 0.375rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      border: 1px solid hsl(var(--border));
      background: hsl(var(--background));
      color: hsl(var(--foreground));
    }

    .chip.active {
      background: hsl(var(--primary));
      color: hsl(var(--primary-foreground));
      border-color: hsl(var(--primary));
    }

    .chip:hover:not(.active) {
      background: hsl(var(--muted));
    }

    .variants {
      display: flex;
      gap: 1rem;
      overflow-x: auto;
      padding-bottom: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .variant-card {
      min-width: 250px;
      padding: 1rem;
      background: hsl(var(--background));
      border: 2px solid hsl(var(--border));
      border-radius: 0.5625rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .variant-card.selected {
      border-color: hsl(var(--primary));
      box-shadow: 0 0 0 2px hsl(var(--primary) / 0.1);
    }

    .variant-card:hover {
      border-color: hsl(var(--primary) / 0.5);
    }

    .variant-title {
      font-size: 0.875rem;
      font-weight: 600;
      color: hsl(var(--foreground));
      margin-bottom: 0.5rem;
    }

    .variant-preview {
      font-size: 0.75rem;
      color: hsl(var(--muted-foreground));
      line-height: 1.4;
    }

    .confidence-bar {
      margin-top: 1rem;
    }

    .confidence-label {
      display: flex;
      justify-content: space-between;
      font-size: 0.75rem;
      margin-bottom: 0.5rem;
    }

    .confidence-text {
      color: hsl(var(--foreground));
      font-weight: 500;
    }

    .confidence-value {
      color: hsl(var(--chart-1));
      font-weight: 600;
    }

    .progress-bar {
      height: 8px;
      background: hsl(var(--muted));
      border-radius: 9999px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, hsl(var(--chart-1)), hsl(var(--chart-2)));
      transition: width 0.3s ease;
    }

    .toggle-switch {
      position: relative;
      width: 44px;
      height: 24px;
      background: hsl(var(--muted));
      border-radius: 9999px;
      cursor: pointer;
      transition: background 0.2s;
    }

    .toggle-switch.active {
      background: hsl(var(--primary));
    }

    .toggle-thumb {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      background: white;
      border-radius: 50%;
      transition: transform 0.2s;
    }

    .toggle-switch.active .toggle-thumb {
      transform: translateX(20px);
    }
  `;

  @property({ type: Array }) segments = ['New Visitors', 'Returning Users', 'Enterprise', 'Mobile Users'];
  @property({ type: Array }) variants = [
    { title: 'Variant A', preview: 'Original hero with CTA button' },
    { title: 'Variant B', preview: 'Hero with video background' },
    { title: 'Variant C', preview: 'Minimal hero with form' }
  ];
  @state() private activeSegment = 0;
  @state() private selectedVariant = 0;
  @state() private confidence = 87;
  @state() private previewEnabled = false;

  private selectSegment(index: number) {
    this.activeSegment = index;
    console.log('Segment selected:', this.segments[index]);
  }

  private selectVariant(index: number) {
    this.selectedVariant = index;
    console.log('Variant selected:', this.variants[index].title);
  }

  private togglePreview() {
    this.previewEnabled = !this.previewEnabled;
    console.log('Preview mode:', this.previewEnabled ? 'enabled' : 'disabled');
  }

  render() {
    return html`
      <div class="panel">
        <div class="header">
          <h3 class="title">Audience Personalization</h3>
          <div class="toggle-switch ${this.previewEnabled ? 'active' : ''}" @click=${this.togglePreview}>
            <div class="toggle-thumb"></div>
          </div>
        </div>

        <div class="segment-chips">
          ${this.segments.map((segment, index) => html`
            <div 
              class="chip ${this.activeSegment === index ? 'active' : ''}"
              @click=${() => this.selectSegment(index)}
            >
              ${segment}
            </div>
          `)}
        </div>

        <div class="variants">
          ${this.variants.map((variant, index) => html`
            <div 
              class="variant-card ${this.selectedVariant === index ? 'selected' : ''}"
              @click=${() => this.selectVariant(index)}
            >
              <div class="variant-title">${variant.title}</div>
              <div class="variant-preview">${variant.preview}</div>
            </div>
          `)}
        </div>

        <div class="confidence-bar">
          <div class="confidence-label">
            <span class="confidence-text">Recommendation Confidence</span>
            <span class="confidence-value">${this.confidence}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${this.confidence}%"></div>
          </div>
        </div>
      </div>
    `;
  }
}
