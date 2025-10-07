import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('blog-article-card')
export class BlogArticleCard extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .card {
      background: hsl(var(--card));
      border: 1px solid hsl(var(--card-border));
      border-radius: 0.5625rem;
      overflow: hidden;
      transition: all 0.2s ease-in-out;
      cursor: pointer;
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .card:hover {
      transform: scale(1.02);
      box-shadow: 0px 10px 20px -5px hsl(220 20% 15% / 0.12), 0px 8px 16px -8px hsl(220 20% 15% / 0.08);
    }

    .image-container {
      width: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: hsl(var(--muted));
    }

    .image-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .content {
      padding: 1.5rem;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .category {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background: hsl(var(--primary));
      color: hsl(var(--primary-foreground));
      font-size: 0.75rem;
      font-weight: 500;
      border-radius: 9999px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.75rem;
      width: fit-content;
    }

    .title {
      font-size: 1.25rem;
      font-weight: 600;
      color: hsl(var(--card-foreground));
      margin: 0 0 0.5rem 0;
      line-height: 1.4;
    }

    .excerpt {
      color: hsl(var(--muted-foreground));
      font-size: 0.875rem;
      line-height: 1.6;
      margin: 0 0 1rem 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      flex: 1;
    }

    .meta {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid hsl(var(--border));
    }

    .author {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex: 1;
    }

    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: hsl(var(--primary));
      color: hsl(var(--primary-foreground));
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .author-name {
      font-size: 0.875rem;
      font-weight: 500;
      color: hsl(var(--foreground));
    }

    .read-time {
      font-size: 0.75rem;
      color: hsl(var(--muted-foreground));
    }
  `;

  @property({ type: String }) image = '';
  @property({ type: String }) category = '';
  @property({ type: String }) title = '';
  @property({ type: String }) excerpt = '';
  @property({ type: String }) author = '';
  @property({ type: String }) readTime = '';

  private handleClick() {
    this.dispatchEvent(new CustomEvent('article-click', {
      bubbles: true,
      composed: true,
      detail: { title: this.title }
    }));
  }

  render() {
    const initials = this.author.split(' ').map(n => n[0]).join('').toUpperCase();

    return html`
      <div class="card" @click=${this.handleClick}>
        <div class="image-container">
          <img src=${this.image} alt=${this.title} />
        </div>
        <div class="content">
          <span class="category">${this.category}</span>
          <h3 class="title">${this.title}</h3>
          <p class="excerpt">${this.excerpt}</p>
          <div class="meta">
            <div class="author">
              <div class="avatar">${initials}</div>
              <span class="author-name">${this.author}</span>
            </div>
            <span class="read-time">${this.readTime}</span>
          </div>
        </div>
      </div>
    `;
  }
}
