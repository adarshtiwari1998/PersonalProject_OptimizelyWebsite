# Design Guidelines: Optimizely + Lit Blog Platform Portfolio

## Design Approach

**Selected Approach**: Hybrid Design System with Enterprise Polish

**Justification**: This project requires demonstrating enterprise CMS capabilities (Optimizely patterns) while maintaining modern blog aesthetics. We'll draw inspiration from:
- **Optimizely's Design Language**: Clean, professional, data-driven interfaces
- **Medium/Substack**: Reader-focused blog layouts with excellent typography
- **Linear/Notion**: Modern dashboard aesthetics for CMP workflow interfaces

**Core Principles**:
1. **Enterprise Credibility**: Professional design patterns that reflect Optimizely's enterprise positioning
2. **Component Showcase**: Each Lit component should be visually distinct and well-crafted
3. **Technical Clarity**: Clear demonstration of personalization, A/B testing, and CMS features
4. **Reading Experience**: Optimized typography and layout for blog content consumption

## Color Palette

### Light Mode
- **Primary Brand**: 230 70% 50% (Optimizely-inspired blue, professional and trustworthy)
- **Secondary**: 200 60% 45% (Supporting teal for CMP/workflow elements)
- **Background**: 0 0% 98% (Soft white for reduced eye strain)
- **Surface**: 0 0% 100% (Pure white for cards and elevated components)
- **Text Primary**: 220 20% 15% (Near-black with slight blue tint)
- **Text Secondary**: 220 10% 45% (Muted for metadata and labels)
- **Border**: 220 15% 88% (Subtle borders for component separation)
- **Success**: 145 65% 45% (For published status, approvals)
- **Warning**: 35 90% 55% (For draft status, pending reviews)
- **Error**: 5 75% 55% (For blocked workflows)

### Dark Mode
- **Primary Brand**: 230 75% 60% (Slightly lighter blue for visibility)
- **Secondary**: 200 65% 55% (Brighter teal for dark backgrounds)
- **Background**: 220 20% 10% (Deep blue-tinted dark)
- **Surface**: 220 18% 15% (Elevated surface with subtle blue)
- **Text Primary**: 0 0% 95% (Near-white)
- **Text Secondary**: 220 10% 65% (Muted light gray)
- **Border**: 220 15% 25% (Visible borders in dark mode)

## Typography

**Font Stack**: 
- **Headlines**: 'Inter', system-ui, sans-serif (700, 600 weights) - Clean, modern, excellent readability
- **Body/UI**: 'Inter', system-ui, sans-serif (400, 500 weights) - Consistent family for UI elements
- **Code/Technical**: 'JetBrains Mono', 'Fira Code', monospace (400, 600 weights) - For API examples, code blocks

**Type Scale**:
- **Hero/H1**: text-5xl (3rem) on desktop, text-3xl (1.875rem) on mobile - Bold 700
- **H2/Section**: text-3xl (1.875rem) on desktop, text-2xl (1.5rem) on mobile - Semibold 600
- **H3/Card Title**: text-xl (1.25rem) - Semibold 600
- **Body**: text-base (1rem) - Regular 400, line-height 1.7 for optimal reading
- **Small/Meta**: text-sm (0.875rem) - Medium 500
- **Labels**: text-xs (0.75rem) - Medium 500, uppercase with tracking-wide

## Layout System

**Tailwind Spacing Primitives**: Use consistent spacing set of `2, 4, 6, 8, 12, 16, 20, 24, 32` units
- **Micro spacing**: p-2, gap-2 (component internal padding)
- **Standard spacing**: p-4, p-6, gap-4 (cards, buttons, form elements)
- **Section spacing**: py-12, py-16, py-20 (vertical rhythm between sections)
- **Large spacing**: py-24, py-32 (major section breaks, hero areas)

**Grid System**:
- **Blog Content**: max-w-4xl centered (optimal reading width ~65-75 characters)
- **Dashboard/CMP**: max-w-7xl for wide data tables and workflow views
- **Component Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for content blocks showcase

**Responsive Breakpoints**:
- Mobile-first approach with Tailwind defaults
- Critical breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

## Component Library (Lit Web Components)

### Core Blog Components
1. **Article Card** (`<blog-article-card>`)
   - Featured image with 16:9 aspect ratio
   - Category tag (pill-shaped, primary color)
   - Title (text-xl, semibold)
   - Excerpt (2-line clamp, text-secondary)
   - Author info with avatar (32px circle)
   - Read time and publish date metadata
   - Hover: Subtle lift (shadow-md to shadow-lg), scale-[1.02]

2. **Content Block Editor** (`<cms-content-block>`)
   - Drag handle indicator (6 dots icon, text-gray-400)
   - Block type selector (dropdown, border with rounded-lg)
   - Live preview within bordered container
   - Edit/Delete action buttons (ghost style, top-right)
   - Smooth expand/collapse for settings

3. **Personalization Widget** (`<personalization-panel>`)
   - Audience segment selector with chip-style pills
   - Content variant cards in horizontal scroll
   - Real-time preview toggle (switch component)
   - Confidence score indicator (progress bar, gradient fill)

4. **A/B Test Manager** (`<ab-test-config>`)
   - Split variant cards (50/50 or custom split visualization)
   - Traffic allocation slider (range input with percentage display)
   - Metrics dashboard (conversion rate, engagement time as stat cards)
   - Winner declaration banner (success color with trophy icon)

5. **CMP Workflow Status** (`<workflow-status>`)
   - Pipeline visualization (connected dots/circles showing stages)
   - Current stage highlight (primary color, larger dot)
   - Action buttons contextual to stage (Approve, Reject, Publish)
   - Activity timeline (vertical list with timestamps)

### Navigation & Layout
- **Header**: Sticky navigation (backdrop-blur-md, border-b), logo left, nav center, user actions right
- **Sidebar Dashboard**: w-64 collapsible, icon + label navigation items
- **Content Toolbar**: Floating action bar (shadow-xl, rounded-full) for quick actions

## Images Strategy

### Hero Section
**Large Hero Image**: Yes - Full-width hero (h-[500px] lg:h-[600px]) with overlay
- Image Description: Modern developer workspace - sleek laptop showing code editor with Optimizely dashboard, clean desk setup, natural lighting, professional photography style
- Overlay: gradient from 220 60% 10% / 0.7 to transparent (ensures text readability)
- Hero Text: White text (drop-shadow for depth), centered with max-w-4xl
- CTA Buttons: Outlined variant with backdrop-blur-sm background

### Content Images
1. **Blog Article Thumbnails**: 
   - Abstract tech illustrations or gradient meshes (16:9 ratio)
   - Each represents article category (CMS, personalization, A/B testing)
   - Consistent visual style (modern, colorful, professional)

2. **Dashboard Placeholder Charts**:
   - Line chart mockups for A/B test results
   - Bar charts for content performance metrics
   - Use primary/secondary color palette

3. **Component Preview Screenshots**:
   - Lit component code examples with syntax highlighting
   - Browser mockups showing rendered components
   - Side-by-side before/after for personalization demos

### Image Placement
- Hero: Full-width at top
- Article cards: Left-aligned thumbnail (or top on mobile)
- Dashboard: Chart images within stat cards (aspect-square or 16:9)
- Documentation: Inline screenshots with rounded-lg borders and shadow-md

## Special Considerations

### A/B Testing Visualization
- **Variant Comparison**: Side-by-side layout with vertical divider
- **Statistical Significance**: Badge component showing confidence level (95%, 99%)
- **Real-time Updates**: Subtle pulse animation on metrics that update
- **Winner Highlight**: Green border-2 with checkmark icon

### Personalization UI
- **Segment Builder**: Tag-style UI for audience criteria (AND/OR logic visual)
- **Content Preview**: Device frame mockups (mobile/desktop) showing personalized content
- **Rule Engine**: Card-based rule display with IF/THEN visual hierarchy

### CMP Workflow Interface
- **Kanban Board**: Content cards in columns (Draft → Review → Scheduled → Published)
- **Approval Stamps**: Badge overlays showing approver and timestamp
- **Publishing Calendar**: Grid view with content scheduled on dates

### Dark Mode Specifics
- Maintain form input backgrounds at surface color (not transparent)
- Code blocks: slightly elevated (surface + 5% lightness)
- Borders: higher contrast (border + 10% lightness from base)
- Images: subtle opacity reduction (95%) to reduce harsh contrast

## Accessibility & Polish
- Focus states: 2px ring with primary color, offset-2
- Interactive elements: min-height of 44px for touch targets
- Smooth transitions: transition-all duration-200 ease-in-out for micro-interactions
- Loading states: Skeleton screens matching component structure (pulse animation)
- Empty states: Centered illustration + helpful text + primary action CTA

This design creates a polished, enterprise-grade portfolio piece that authentically demonstrates Optimizely CMS patterns, Lit component architecture, and modern web development practices while maintaining excellent user experience for blog readers.