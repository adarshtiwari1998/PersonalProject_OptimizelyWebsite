import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('cms-content-block')
export class CMSContentBlock extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .block {
      background: hsl(var(--card));
      border: 1px solid hsl(var(--card-border));
      border-radius: 0.5625rem;
      padding: 1rem;
      margin-bottom: 1rem;
    }

    .block-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .drag-handle {
      color: hsl(var(--muted-foreground));
      cursor: grab;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .dot {
      width: 4px;
      height: 4px;
      background: currentColor;
      border-radius: 50%;
    }

    .block-type {
      flex: 1;
      padding: 0.5rem 0.75rem;
      background: hsl(var(--secondary));
      color: hsl(var(--secondary-foreground));
      border: 1px solid hsl(var(--border));
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
    }

    .action-btn {
      padding: 0.5rem;
      background: transparent;
      border: none;
      color: hsl(var(--muted-foreground));
      cursor: pointer;
      border-radius: 0.375rem;
      transition: all 0.2s;
    }

    .action-btn:hover {
      background: hsl(var(--muted));
      color: hsl(var(--foreground));
    }

    .preview {
      padding: 1rem;
      background: hsl(var(--background));
      border: 1px solid hsl(var(--border));
      border-radius: 0.375rem;
      font-size: 0.875rem;
      color: hsl(var(--foreground));
    }

    .settings {
      margin-top: 1rem;
      padding: 1rem;
      background: hsl(var(--muted));
      border-radius: 0.375rem;
    }

    .settings-title {
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 0.75rem;
      color: hsl(var(--foreground));
    }

    .setting-row {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }

    .setting-label {
      flex: 1;
      font-size: 0.75rem;
      color: hsl(var(--muted-foreground));
    }

    .setting-value {
      font-size: 0.75rem;
      font-weight: 500;
      color: hsl(var(--foreground));
    }
  `;

  @property({ type: String }) blockType = 'text';
  @property({ type: String }) content = '';
  @state() private expanded = false;

  private handleEdit() {
    console.log('Edit block:', this.blockType);
    this.dispatchEvent(new CustomEvent('block-edit', {
      bubbles: true,
      composed: true,
      detail: { type: this.blockType }
    }));
  }

  private handleDelete() {
    console.log('Delete block:', this.blockType);
    this.dispatchEvent(new CustomEvent('block-delete', {
      bubbles: true,
      composed: true,
      detail: { type: this.blockType }
    }));
  }

  private toggleSettings() {
    this.expanded = !this.expanded;
  }

  render() {
    return html`
      <div class="block">
        <div class="block-header">
          <div class="drag-handle">
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
          </div>
          <div class="block-type">${this.blockType}</div>
          <div class="actions">
            <button class="action-btn" @click=${this.toggleSettings} title="Settings">⚙️</button>
            <button class="action-btn" @click=${this.handleEdit} title="Edit">✏️</button>
            <button class="action-btn" @click=${this.handleDelete} title="Delete">🗑️</button>
          </div>
        </div>
        <div class="preview">${this.content}</div>
        ${this.expanded ? html`
          <div class="settings">
            <div class="settings-title">Block Settings</div>
            <div class="setting-row">
              <span class="setting-label">Block ID:</span>
              <span class="setting-value">${Math.random().toString(36).substr(2, 9)}</span>
            </div>
            <div class="setting-row">
              <span class="setting-label">Visibility:</span>
              <span class="setting-value">Published</span>
            </div>
            <div class="setting-row">
              <span class="setting-label">Last Modified:</span>
              <span class="setting-value">${new Date().toLocaleDateString()}</span>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }
}
