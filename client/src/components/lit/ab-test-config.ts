import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('ab-test-config')
export class ABTestConfig extends LitElement {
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

    .header {
      margin-bottom: 1.5rem;
    }

    .title {
      font-size: 1.125rem;
      font-weight: 600;
      color: hsl(var(--foreground));
      margin-bottom: 0.5rem;
    }

    .subtitle {
      font-size: 0.875rem;
      color: hsl(var(--muted-foreground));
    }

    .variants-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .variant {
      background: hsl(var(--background));
      border: 2px solid hsl(var(--border));
      border-radius: 0.5625rem;
      padding: 1.25rem;
      position: relative;
    }

    .variant.winner {
      border-color: hsl(var(--chart-3));
      background: hsl(var(--chart-3) / 0.05);
    }

    .winner-badge {
      position: absolute;
      top: -0.5rem;
      right: 1rem;
      background: hsl(var(--chart-3));
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .variant-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .variant-name {
      font-size: 1rem;
      font-weight: 600;
      color: hsl(var(--foreground));
    }

    .variant-traffic {
      font-size: 0.875rem;
      font-weight: 500;
      color: hsl(var(--primary));
    }

    .metrics {
      display: grid;
      gap: 0.75rem;
    }

    .metric {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .metric-label {
      font-size: 0.75rem;
      color: hsl(var(--muted-foreground));
    }

    .metric-value {
      font-size: 0.875rem;
      font-weight: 600;
      color: hsl(var(--foreground));
    }

    .metric-value.positive {
      color: hsl(var(--chart-3));
    }

    .slider-container {
      margin-top: 1.5rem;
      padding: 1rem;
      background: hsl(var(--background));
      border-radius: 0.5625rem;
    }

    .slider-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
    }

    .slider-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: hsl(var(--foreground));
    }

    .slider-value {
      font-size: 0.875rem;
      font-weight: 600;
      color: hsl(var(--primary));
    }

    .slider {
      width: 100%;
      height: 8px;
      background: hsl(var(--muted));
      border-radius: 9999px;
      position: relative;
      cursor: pointer;
    }

    .slider-fill {
      height: 100%;
      background: hsl(var(--primary));
      border-radius: 9999px;
      position: relative;
    }

    .slider-thumb {
      position: absolute;
      right: -8px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      background: hsl(var(--primary));
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid hsl(var(--border));
    }

    .stat {
      text-align: center;
    }

    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: hsl(var(--foreground));
      margin-bottom: 0.25rem;
    }

    .stat-label {
      font-size: 0.75rem;
      color: hsl(var(--muted-foreground));
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
  `;

  @property({ type: String }) testName = 'Hero CTA Test';
  @property({ type: Number }) traffic = 50;
  @state() private variantA = { 
    conversions: 342, 
    rate: 4.2, 
    engagement: 156 
  };
  @state() private variantB = { 
    conversions: 389, 
    rate: 5.1, 
    engagement: 178 
  };

  private handleSliderChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.traffic = parseInt(input.value);
    console.log('Traffic allocation:', this.traffic);
  }

  render() {
    return html`
      <div class="container">
        <div class="header">
          <h3 class="title">${this.testName}</h3>
          <p class="subtitle">A/B test running for 14 days • 7,823 visitors</p>
        </div>

        <div class="variants-grid">
          <div class="variant">
            <div class="variant-header">
              <span class="variant-name">Variant A (Control)</span>
              <span class="variant-traffic">${this.traffic}%</span>
            </div>
            <div class="metrics">
              <div class="metric">
                <span class="metric-label">Conversions</span>
                <span class="metric-value">${this.variantA.conversions}</span>
              </div>
              <div class="metric">
                <span class="metric-label">Conversion Rate</span>
                <span class="metric-value">${this.variantA.rate}%</span>
              </div>
              <div class="metric">
                <span class="metric-label">Avg. Engagement</span>
                <span class="metric-value">${this.variantA.engagement}s</span>
              </div>
            </div>
          </div>

          <div class="variant winner">
            <div class="winner-badge">🏆 Winner</div>
            <div class="variant-header">
              <span class="variant-name">Variant B</span>
              <span class="variant-traffic">${100 - this.traffic}%</span>
            </div>
            <div class="metrics">
              <div class="metric">
                <span class="metric-label">Conversions</span>
                <span class="metric-value positive">${this.variantB.conversions}</span>
              </div>
              <div class="metric">
                <span class="metric-label">Conversion Rate</span>
                <span class="metric-value positive">${this.variantB.rate}%</span>
              </div>
              <div class="metric">
                <span class="metric-label">Avg. Engagement</span>
                <span class="metric-value positive">${this.variantB.engagement}s</span>
              </div>
            </div>
          </div>
        </div>

        <div class="slider-container">
          <div class="slider-header">
            <span class="slider-label">Traffic Allocation</span>
            <span class="slider-value">${this.traffic}% / ${100 - this.traffic}%</span>
          </div>
          <div class="slider">
            <div class="slider-fill" style="width: ${this.traffic}%">
              <div class="slider-thumb"></div>
            </div>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            .value=${this.traffic.toString()}
            @input=${this.handleSliderChange}
            style="width: 100%; margin-top: 0.5rem; opacity: 0; position: absolute; pointer-events: auto;"
          />
        </div>

        <div class="stats-grid">
          <div class="stat">
            <div class="stat-value">95%</div>
            <div class="stat-label">Confidence</div>
          </div>
          <div class="stat">
            <div class="stat-value">+21.4%</div>
            <div class="stat-label">Improvement</div>
          </div>
          <div class="stat">
            <div class="stat-value">7.8k</div>
            <div class="stat-label">Total Visitors</div>
          </div>
        </div>
      </div>
    `;
  }
}
