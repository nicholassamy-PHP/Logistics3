# Neovation FP&A Dashboard — Style Guide

> Visual identity, component patterns, responsive behavior, and accessibility standards for the Neovation Finance Dashboard.

---

## Table of Contents

1. [Brand & Visual Identity](#1-brand--visual-identity)
2. [Component Patterns](#2-component-patterns)
3. [Responsive Behavior](#3-responsive-behavior)
4. [Accessibility](#4-accessibility)
5. [Data Formatting & Number Standards](#5-data-formatting--number-standards)
6. [Motion & Animation](#6-motion--animation)
7. [Professional Trust & UX Principles](#7-professional-trust--ux-principles)

---

## 1. Brand & Visual Identity

### 1.1 Color System

All colors are defined as CSS custom properties in `src/index.css` and referenced throughout the application via Tailwind CSS utility classes.

#### Backgrounds

| Token                  | Value     | Usage                              |
| ---------------------- | --------- | ---------------------------------- |
| `--neo-bg-primary`     | `#0a0e1a` | Page background, deep surfaces     |
| `--neo-bg-secondary`   | `#111827` | Sidebar, footer, scrollbar tracks  |
| `--neo-bg-card`        | `#1a2235` | Card surfaces, modal panels        |
| `--neo-bg-card-hover`  | `#1f2a42` | Card / row hover state             |

#### Borders

| Token          | Value     | Usage                                       |
| -------------- | --------- | ------------------------------------------- |
| `--neo-border` | `#2a3654` | Card borders, dividers, table row separators |

#### Text

| Token                  | Value     | Usage                                  |
| ---------------------- | --------- | -------------------------------------- |
| `--neo-text-primary`   | `#f1f5f9` | Headings, primary body text            |
| `--neo-text-secondary` | `#94a3b8` | Chart axis labels, secondary info      |
| `--neo-text-muted`     | `#64748b` | Captions, timestamps, helper text      |

#### Accent / Semantic Colors

| Token                  | Value     | Semantic Role     | Example Usage                          |
| ---------------------- | --------- | ----------------- | -------------------------------------- |
| `--neo-accent-blue`    | `#3b82f6` | **Primary**       | Active nav, primary buttons, links     |
| `--neo-accent-green`   | `#10b981` | **Success**       | Positive variance, favorable metrics   |
| `--neo-accent-red`     | `#ef4444` | **Error**         | Negative variance, destructive actions |
| `--neo-accent-amber`   | `#f59e0b` | **Warning**       | Budget warnings, COGS indicators       |
| `--neo-accent-purple`  | `#8b5cf6` | **Accent**        | Branding gradient, scenario tools      |
| `--neo-accent-cyan`    | `#06b6d4` | **Info**          | Informational badges, supplementary    |
| `--neo-accent-pink`    | `#ec4899` | **Highlight**     | Sparklines, special call-outs          |

#### Severity Scale (Risks & Flags)

Used for risk cards, alert badges, and priority indicators:

| Severity   | Text Color       | Background          | Border               |
| ---------- | ---------------- | ------------------- | -------------------- |
| Critical   | `text-red-400`   | `bg-red-500/15`     | `border-red-500/30`  |
| High       | `text-orange-400` | `bg-orange-500/15` | `border-orange-500/30` |
| Medium     | `text-amber-400` | `bg-amber-500/15`   | `border-amber-500/30` |
| Low        | `text-blue-400`  | `bg-blue-500/15`    | `border-blue-500/30` |

#### Priority Scale (Recommendations)

Used for recommendation cards and action-item badges:

| Priority    | Text Color        | Background           | Border                 |
| ----------- | ----------------- | -------------------- | ---------------------- |
| Immediate   | `text-red-400`    | `bg-red-500/15`      | `border-red-500/30`    |
| Short-Term  | `text-amber-400`  | `bg-amber-500/15`    | `border-amber-500/30`  |
| Medium-Term | `text-blue-400`   | `bg-blue-500/15`     | `border-blue-500/30`   |
| Long-Term   | `text-purple-400` | `bg-purple-500/15`   | `border-purple-500/30` |

#### Effort Badges

Used on recommendation cards to indicate implementation effort:

| Effort | Colors                                |
| ------ | ------------------------------------- |
| Low    | `text-emerald-400 bg-emerald-500/15`  |
| Medium | `text-amber-400 bg-amber-500/15`      |
| High   | `text-red-400 bg-red-500/15`          |

#### Cash Flow Status Colors

Used in the 13-week cash flow table:

| Status      | Text Color          | Background            | Border                   |
| ----------- | ------------------- | --------------------- | ------------------------ |
| Pitfall     | `text-red-400`      | `bg-red-500/15`       | `border-red-500/20`      |
| Opportunity | `text-emerald-400`  | `bg-emerald-500/15`   | `border-emerald-500/20`  |
| Stable      | `text-gray-400`     | `bg-gray-500/15`      | —                        |

#### Opacity System

Semantic colors use a consistent opacity ladder for layering backgrounds, text, and borders:

| Opacity | Tailwind Suffix | Usage                                       |
| ------- | --------------- | ------------------------------------------- |
| 5%      | `/5`            | Subtle row tinting (pitfall/opportunity rows)|
| 10%     | `/10`           | Badge backgrounds, icon containers           |
| 15%     | `/15`           | Status pill backgrounds, card tints          |
| 20%     | `/20`           | Lighter badge borders                        |
| 30%     | `/30`           | Standard badge borders, hover card borders   |
| 50%     | `/50`           | Table row border separators, selected rings  |
| 70%     | `/70`           | De-emphasized supporting text                |

**Rule**: Always apply the same hue across the trio — e.g., for a "success" pill:
`bg-emerald-500/15 text-emerald-400 border-emerald-500/30`.

#### Interactive State Colors

| State    | Pattern                                              | Usage                           |
| -------- | ---------------------------------------------------- | ------------------------------- |
| Default  | `text-gray-400` / `border-[#2a3654]`                | Resting state                   |
| Hover    | `hover:bg-[#1f2a42]` / `hover:border-gray-500`      | Rows, buttons, nav items        |
| Active   | `bg-blue-500/15 text-blue-400`                       | Active nav item, active filters |
| Selected | `ring-1 ring-blue-500/50` or `bg-blue-500/10`        | Selected table row, pie slice   |
| Focus    | `focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`| Keyboard focus indicator       |
| Disabled | `disabled:opacity-50 disabled:cursor-not-allowed`    | Buttons, inputs                 |

#### Gradient Usage

The brand logo uses a single gradient:

```css
background: linear-gradient(to bottom right, #3b82f6, #7c3aed);
/* Tailwind: bg-gradient-to-br from-blue-500 to-purple-600 */
```

---

### 1.2 Typography

#### Font Stack

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

**Inter** is the primary typeface. The system font stack serves as fallback. Anti-aliasing is enabled globally (`-webkit-font-smoothing: antialiased`).

#### Type Scale

| Element                 | Size           | Weight            | Color                | Tailwind Classes                               |
| ----------------------- | -------------- | ----------------- | -------------------- | ---------------------------------------------- |
| Page heading (h2)       | 18px (`lg`)    | 600 (`semibold`)  | White                | `text-lg font-semibold text-white`             |
| Card title (h3)         | 14px (`sm`)    | 600 (`semibold`)  | White                | `text-sm font-semibold text-white`             |
| Card subtitle           | 12px (`xs`)    | 400 (`normal`)    | Gray-500             | `text-xs text-gray-500`                        |
| KPI value               | 24px (`2xl`)   | 700 (`bold`)      | White                | `text-2xl font-bold text-white`                |
| Body text / table cells | 14px (`sm`)    | 400 (`normal`)    | Gray-200 / Gray-300  | `text-sm text-gray-200`                        |
| Table header            | 12px (`xs`)    | 500 (`medium`)    | Gray-500             | `text-xs text-gray-500 font-medium`            |
| Sidebar nav item        | 13px           | 500 (`medium`)    | Gray-400 / Blue-400  | `text-[13px] font-medium`                      |
| Sidebar group label     | 10px           | 600 (`semibold`)  | Gray-600             | `text-[10px] font-semibold uppercase tracking-wider` |
| Small labels / badges   | 10–11px        | 600 (`semibold`)  | Varies               | `text-[10px] font-semibold` / `text-[11px]`   |
| Footer                  | 12px (`xs`)    | 400 (`normal`)    | Gray-500             | `text-xs text-gray-500`                        |

#### Heading Hierarchy

1. **Page Title** — `text-lg font-semibold text-white` — One per page, describes the current view.
2. **Card Title** — `text-sm font-semibold text-white` — Inside `<Card>` headers.
3. **Section Label** — `text-xs font-semibold uppercase tracking-wider text-gray-500` — Group separators in lists or sidebar.

---

### 1.3 Spacing System

The dashboard uses Tailwind CSS v4's default spacing scale (1 unit = 4px). Common patterns:

| Context              | Spacing        | Tailwind     |
| -------------------- | -------------- | ------------ |
| Page padding         | 24px           | `px-6 py-6`  |
| Card internal padding| 20px           | `p-5`        |
| Card header padding  | 20px × 16px   | `px-5 py-4`  |
| Grid gap (cards)     | 24px           | `gap-6`      |
| Grid gap (KPI row)   | 16px           | `gap-4`      |
| Section spacing      | 24px           | `space-y-6`  |
| List item spacing    | 12px           | `space-y-3`  |
| Sidebar nav padding  | 8px horizontal | `px-2`       |
| Sidebar nav item     | 10px × 8px    | `px-2.5 py-2`|

#### Layout Max Width

```
max-width: 1920px  →  Tailwind: max-w-[1920px]
```

Content is centered with `mx-auto` at this max-width.

---

## 2. Component Patterns

### 2.1 Buttons

All buttons use `rounded-lg`, `text-sm font-medium`, and `transition-colors`.

#### Primary Button

```html
<button class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium
               hover:bg-blue-700 transition-colors">
  Action
</button>
```

- Background: `bg-blue-600` → hover: `bg-blue-700`
- Text: white, 14px, medium weight
- Use for the main CTA on a page (e.g., "Export", "Test Connection")

#### Secondary / Ghost Button

```html
<button class="px-4 py-2 bg-[#1a2235] border border-[#2a3654] text-gray-300
               rounded-lg text-sm font-medium hover:border-gray-500 transition-colors">
  Cancel
</button>
```

- Background: card surface color (`#1a2235`)
- Border: standard border color, brightens on hover
- Use for secondary actions (e.g., "Reset", "Use Demo Data")

#### Icon + Label Button

```html
<button class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white
               rounded-lg text-sm hover:bg-blue-700 transition-colors">
  <Download size={14} /> Export
</button>
```

- Icon at 14px, left-aligned with 8px gap
- Same primary/secondary styling applies

#### Destructive Button

```html
<button class="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium
               hover:bg-red-700 transition-colors">
  Delete
</button>
```

- Background: `bg-red-600` → hover: `bg-red-700`
- Reserved for irreversible or high-risk actions

#### Disabled State

```html
<button disabled class="... disabled:opacity-50 disabled:cursor-not-allowed">
  Submit
</button>
```

- Reduce opacity to 50%
- Change cursor to `not-allowed`
- Applied to both primary and secondary variants

#### Loading State

```html
<button disabled class="... disabled:opacity-50 disabled:cursor-not-allowed">
  Testing...
</button>
```

- Replace button label with a progressive text indicator (e.g., "Testing...")
- Button remains disabled during loading
- Future enhancement: add a spinner icon (`<Loader2 class="animate-spin" />`)

---

### 2.2 Forms

#### Text Input

```html
<input class="w-full px-3 py-2 bg-[#0a0e1a] border border-[#2a3654] rounded-lg
              text-white placeholder-gray-500 text-sm
              focus:outline-none focus:border-blue-500" />
```

- Background: deepest surface (`#0a0e1a`)
- Border: standard, transitions to `blue-500` on focus
- Text: white, 14px; placeholder: gray-500
- No outline on focus — border color change only

#### Label

```html
<label class="block text-sm font-medium text-gray-300 mb-1">
  Field Name
</label>
```

- 14px, medium weight, gray-300
- 4px bottom margin before input

#### Helper Text

```html
<p class="text-xs text-gray-500 mt-1">Descriptive help text</p>
```

- 12px, gray-500, 4px top margin

#### Validation Error (Convention)

```html
<p class="text-xs text-red-400 mt-1">This field is required</p>
```

- Same position as helper text, but in `text-red-400`
- Input border should change to `border-red-500` on error

#### Required Indicator (Convention)

```html
<label class="block text-sm font-medium text-gray-300 mb-1">
  Field Name <span class="text-red-400">*</span>
</label>
```

- Red asterisk appended to label text

#### Range Slider

```html
<input type="range" class="w-full h-2 rounded-full appearance-none cursor-pointer"
       style="background: linear-gradient(...)" />
```

- Custom gradient background to indicate value position
- Height: 8px, fully rounded
- Label and value shown above, min/max below
- Used in the Scenario Modeler page

---

### 2.3 Cards

All cards use the shared `<Card>` component (`src/components/shared/Card.tsx`).

#### Base Card

```
bg-[#1a2235] border border-[#2a3654] rounded-xl
```

- Background: `#1a2235`
- Border: 1px solid `#2a3654`
- Border-radius: `xl` (12px)
- Internal padding: `p-5` (20px) — can be disabled with `noPadding`

#### Card with Header

```html
<Card title="Card Title" subtitle="Optional subtitle text" badge={<BadgeElement />}>
  {children}
</Card>
```

- Header separated by `border-b border-[#2a3654]`
- Title: `text-sm font-semibold text-white`
- Subtitle: `text-xs text-gray-500 mt-0.5`
- Optional right-aligned badge slot

#### KPI / Stat Card

```
bg-[#1a2235] border border-[#2a3654] rounded-xl p-5
hover:border-blue-500/30 transition-colors
```

- Same base card + hover effect (border glows blue at 30% opacity)
- Layout: icon top-left, change badge top-right, value + label bottom
- Value: `text-2xl font-bold text-white`
- Label: `text-xs text-gray-400 mt-1`
- Icon container: colored background at 10% opacity (`bg-emerald-500/10`)

#### Risk / Alert Card

```
rounded-xl border p-5 ${getSeverityColor(severity)}
```

- Uses severity-based styling (see Severity Scale above)
- Contains: severity badge, category tag, title, description
- Sub-sections ("Impact", "Recommendation") use `bg-black/20 rounded-lg p-2.5`

#### Inline Stat Card (No Header)

Used for summary rows (e.g., Revenue Analysis top bar):

```html
<div class="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
  <p class="text-xs text-gray-500">Label</p>
  <p class="text-2xl font-bold text-white mt-1">$1.2M</p>
  <span class="text-xs text-gray-500">Supporting detail</span>
</div>
```

---

### 2.4 Tables

Tables are rendered as standard HTML `<table>` elements inside `<Card noPadding>` or `<Card>` with `overflow-x-auto`.

#### Table Header

```html
<thead>
  <tr class="text-xs text-gray-500 border-b border-[#2a3654]">
    <th class="text-left pb-3 font-medium">Column Name</th>
    <th class="text-right pb-3 font-medium">Numeric Column</th>
  </tr>
</thead>
```

- 12px, gray-500, medium weight
- Left-aligned for text columns, right-aligned for numeric columns
- Bottom border as separator

#### Table Header (Sticky / Tinted)

For full-page tables like P&L Statement:

```html
<tr class="text-xs text-gray-500 border-b border-[#2a3654] bg-[#111827]/50">
  <th class="text-left py-3 px-5 font-medium">...</th>
</tr>
```

- Tinted background: `bg-[#111827]/50`
- Increased padding: `py-3 px-5`

#### Table Row

```html
<tr class="border-b border-[#2a3654]/50 hover:bg-[#1f2a42]">
  <td class="py-2.5 text-gray-200">Row content</td>
  <td class="text-right text-gray-300">$12,345</td>
</tr>
```

- Row border at 50% opacity
- Hover: card-hover background
- Text colors: gray-200 for primary data, gray-400/500 for secondary
- Positive values: `text-emerald-400`, negative: `text-red-400`

#### Total / Summary Row

```html
<tr class="font-bold">
  <td class="py-3 text-white">Total</td>
  <td class="text-right text-white">$1,234,567</td>
</tr>
```

- Bold weight, white text
- Optionally background-tinted: `bg-[#111827]/30`

#### Section Header Row (P&L Style)

```html
<tr class="bg-[#0a0e1a]/50">
  <td class="text-blue-400 font-semibold text-xs uppercase tracking-wider">REVENUE</td>
  <td colspan="7"></td>
</tr>
```

- Blue text, uppercase, wide tracking
- Darker background to visually separate sections

#### Sort, Filter, Search, Pagination

These features are not yet implemented in the current codebase. When adding them, follow these conventions:

- **Sort indicators**: Use `lucide-react` icons (`ArrowUpDown`, `ArrowUp`, `ArrowDown`) at 12px next to column headers. Active sort column highlighted in `text-blue-400`.
- **Search bar**: Place above the table, full-width input matching the standard form input style.
- **Filter dropdowns**: Use secondary button style with a `Filter` icon. Active filters shown as removable pills (`bg-blue-500/15 text-blue-400 rounded-full px-2 py-0.5 text-xs`).
- **Pagination**: Row of small buttons below the table. Active page: `bg-blue-600 text-white`. Inactive: `bg-[#1a2235] text-gray-400 border border-[#2a3654]`. Include prev/next arrows.

#### Empty State (No Data)

```html
<div class="flex flex-col items-center justify-center py-16 text-center">
  <SearchX size={40} class="text-gray-600 mb-3" />
  <p class="text-sm text-gray-400">No data available</p>
  <p class="text-xs text-gray-500 mt-1">Try adjusting your filters or date range</p>
</div>
```

- Centered vertically within the card
- Muted icon (40px, gray-600), descriptive message, optional action hint

---

### 2.5 Modals & Slide-Over Panels

#### Modal Overlay

```html
<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
  ...
</div>
```

- Fixed full-screen overlay
- Background: black at 60% opacity with backdrop blur
- z-index: 50

#### Modal Panel

```html
<div class="bg-[#1a2235] border border-[#2a3654] rounded-2xl w-full max-w-lg p-6 shadow-2xl">
  <!-- Header -->
  <div class="flex items-center justify-between mb-6">
    <h2 class="text-lg font-semibold text-white">Modal Title</h2>
    <button class="p-1 text-gray-400 hover:text-white">
      <X size={20} />
    </button>
  </div>
  <!-- Content -->
  <div class="space-y-4">...</div>
</div>
```

- Border-radius: `2xl` (16px) — slightly rounder than cards
- Max-width: `max-w-lg` (512px)
- Padding: 24px
- Shadow: `shadow-2xl`
- Close button: top-right, X icon, gray-400 → white on hover

#### Slide-Over Panel (Convention)

When adding slide-over panels (e.g., detail drawers), follow this pattern:

```html
<div class="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
  <div class="w-full max-w-md h-screen bg-[#1a2235] border-l border-[#2a3654]
              shadow-2xl overflow-y-auto animate-slide-in-right">
    <!-- Header with close button -->
    <!-- Scrollable content -->
  </div>
</div>
```

- Slides in from the right
- Max-width: `max-w-md` (448px)
- Full height, scrollable content
- Left border instead of full border

---

### 2.6 Navigation

#### Sidebar (Desktop)

The sidebar (`src/components/layout/DashboardLayout.tsx`) is the primary navigation element.

**Structure:**
- Fixed left, full viewport height (`h-screen`)
- Width: 220px expanded / 60px collapsed
- Background: `bg-[#111827]`
- Border: right border `border-[#2a3654]`
- z-index: 50

**Sections (top to bottom):**
1. **Logo area** — Brand icon (gradient square, 36px) + app name. Separated by bottom border.
2. **Nav groups** — Scrollable area with labeled sections (Overview, Analysis, Statements, Tools, Insights).
3. **Footer** — Connection status, settings button, collapse toggle. Separated by top border.

**Nav Item (Active):**
```
bg-blue-500/15 text-blue-400
```

**Nav Item (Inactive):**
```
text-gray-400 hover:text-gray-200 hover:bg-[#1a2235]
```

**Collapsed State:**
- Icons only, centered
- Tooltips via `title` attribute
- Group labels hidden

#### Mobile Bottom Nav (Convention)

Not yet implemented. When adding mobile navigation:

```html
<nav class="fixed bottom-0 left-0 right-0 z-50 bg-[#111827] border-t border-[#2a3654]
            flex justify-around items-center py-2 px-4 md:hidden">
  <button class="flex flex-col items-center gap-1 text-gray-400">
    <LayoutDashboard size={20} />
    <span class="text-[10px]">Dashboard</span>
  </button>
  <!-- Active: text-blue-400 -->
</nav>
```

- Show on mobile (`md:hidden`), hide sidebar
- 5 primary nav items maximum
- Icon + label stacked vertically
- Active: `text-blue-400`, inactive: `text-gray-400`

#### Breadcrumbs (Convention)

For sub-page navigation when added:

```html
<nav class="flex items-center gap-2 text-sm text-gray-500 mb-4">
  <a href="#" class="hover:text-gray-300 transition-colors">Dashboard</a>
  <ChevronRight size={14} class="text-gray-600" />
  <span class="text-gray-200">Current Page</span>
</nav>
```

- Gray-500 for ancestors (links), gray-200 for current page
- Chevron separator at 14px
- Placed above the page title

---

### 2.7 Toast Notifications (Convention)

Not yet implemented. When adding toasts, follow this pattern:

**Container:**
```html
<div class="fixed top-4 right-4 z-[60] space-y-2 w-full max-w-sm">
  <!-- Toast items stack here -->
</div>
```

**Toast Variants:**

| Variant | Icon         | Border Color         | Icon Color          |
| ------- | ------------ | -------------------- | ------------------- |
| Success | `CheckCircle`| `border-emerald-500/30` | `text-emerald-400` |
| Error   | `XCircle`    | `border-red-500/30`  | `text-red-400`      |
| Info    | `Info`       | `border-blue-500/30` | `text-blue-400`     |
| Warning | `AlertTriangle` | `border-amber-500/30` | `text-amber-400` |

**Toast Structure:**
```html
<div class="bg-[#1a2235] border border-emerald-500/30 rounded-xl p-4 shadow-2xl
            flex items-start gap-3 animate-slide-in-right">
  <CheckCircle size={18} class="text-emerald-400 shrink-0 mt-0.5" />
  <div class="flex-1">
    <p class="text-sm font-medium text-white">Success</p>
    <p class="text-xs text-gray-400 mt-0.5">Your changes have been saved.</p>
  </div>
  <button class="text-gray-500 hover:text-white">
    <X size={14} />
  </button>
</div>
```

- Auto-dismiss after 5 seconds
- Slide in from right, fade out on dismiss
- Above all other UI (z-index: 60)

---

### 2.8 Loading States

#### Skeleton Loader (Convention)

```html
<div class="animate-pulse space-y-4">
  <div class="h-4 bg-[#2a3654] rounded w-3/4"></div>
  <div class="h-4 bg-[#2a3654] rounded w-1/2"></div>
  <div class="h-32 bg-[#2a3654] rounded-xl"></div>
</div>
```

- Use `animate-pulse` from Tailwind
- Background: border color (`#2a3654`) for shimmer bars
- Match the approximate shape of the content being loaded
- Apply inside the same card container where content will appear

#### KPI Card Skeleton

```html
<div class="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5 animate-pulse">
  <div class="flex items-start justify-between">
    <div class="w-10 h-10 bg-[#2a3654] rounded-lg"></div>
    <div class="w-16 h-5 bg-[#2a3654] rounded-full"></div>
  </div>
  <div class="mt-4 space-y-2">
    <div class="h-7 bg-[#2a3654] rounded w-24"></div>
    <div class="h-3 bg-[#2a3654] rounded w-32"></div>
  </div>
</div>
```

#### Spinner

```html
<div class="flex items-center justify-center py-12">
  <Loader2 size={24} class="animate-spin text-blue-400" />
</div>
```

- Use `lucide-react` `Loader2` icon with `animate-spin`
- Color: `text-blue-400` (primary accent)
- Center within the container, with generous vertical padding

#### Inline Loading Text

```html
<button disabled class="... disabled:opacity-50">
  Testing...
</button>
```

- Append "..." to the action verb
- Disable interaction during loading

---

### 2.9 Empty States

#### No Data (Generic)

```html
<div class="flex flex-col items-center justify-center h-[280px] text-center">
  <Inbox size={40} class="text-gray-600 mb-3" />
  <p class="text-sm text-gray-400 font-medium">No data yet</p>
  <p class="text-xs text-gray-500 mt-1">Data will appear here once available</p>
</div>
```

#### Selection Required

Used when a user needs to interact first (e.g., select a revenue stream):

```html
<div class="flex items-center justify-center h-[280px] text-gray-500 text-sm">
  Click a revenue stream to see monthly detail
</div>
```

- Simple centered text, no icon
- Gray-500, 14px

#### Empty Search Results

```html
<div class="flex flex-col items-center justify-center py-16 text-center">
  <SearchX size={40} class="text-gray-600 mb-3" />
  <p class="text-sm text-gray-400 font-medium">No matching results</p>
  <p class="text-xs text-gray-500 mt-1 max-w-xs">
    Try adjusting your search terms or clearing filters
  </p>
  <button class="mt-4 px-4 py-2 bg-[#1a2235] border border-[#2a3654]
                  text-gray-300 rounded-lg text-sm hover:border-gray-500 transition-colors">
    Clear Filters
  </button>
</div>
```

---

### 2.10 Error States

#### Error Card

```html
<div class="flex flex-col items-center justify-center py-16 text-center">
  <AlertTriangle size={40} class="text-red-400 mb-3" />
  <p class="text-sm text-gray-200 font-medium">Something went wrong</p>
  <p class="text-xs text-gray-500 mt-1 max-w-xs">
    We couldn't load this data. Please try again.
  </p>
  <button class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm
                  font-medium hover:bg-blue-700 transition-colors">
    Retry
  </button>
</div>
```

- Red icon to signal error
- Brief explanation + retry action
- Center within the card or section

#### Inline Error (Form / Connection)

```html
<span class="text-sm text-red-400">Connection failed. Check credentials.</span>
```

- Inline red text next to the relevant control
- Keep messages concise and actionable

#### Inline Success (Connection)

```html
<span class="text-sm text-emerald-400">Connected successfully!</span>
```

---

### 2.11 Badges & Indicators

#### Variance Badge (`VarianceBadge` component)

```
inline-flex items-center gap-1 rounded-full font-medium
```

| State    | Colors                              | Icon         |
| -------- | ----------------------------------- | ------------ |
| Positive | `bg-emerald-500/10 text-emerald-400`| `TrendingUp` |
| Negative | `bg-red-500/10 text-red-400`        | `TrendingDown`|
| Neutral  | `bg-gray-500/10 text-gray-400`      | `Minus`      |

Sizes: `sm` (12px, `px-2 py-0.5`) and `md` (14px, `px-3 py-1`).

#### Status Pill

```html
<span class="px-3 py-1 bg-blue-500/15 text-blue-400 text-xs rounded-full
             border border-blue-500/30">
  Label
</span>
```

- Fully rounded pill shape
- Background at 15% opacity, text at full, border at 30%

#### Connection Status

```html
<!-- Connected -->
<div class="flex items-center gap-2 text-[11px] font-medium text-emerald-400">
  <Database size={14} /> Sheets Connected
</div>

<!-- Disconnected -->
<div class="flex items-center gap-2 text-[11px] font-medium text-amber-400">
  <Database size={14} /> Demo Data
</div>
```

---

### 2.12 Charts (Recharts)

All charts use the `recharts` library with a consistent dark theme.

#### Common Chart Styling

```tsx
// Grid
<CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />

// Axes
<XAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} />
<YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} />

// Tooltip
<Tooltip contentStyle={{
  background: '#1a2235',
  border: '1px solid #2a3654',
  borderRadius: 8
}} />

// Legend
<Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
```

#### Chart Container

Always wrap charts in `<ResponsiveContainer width="100%" height={N}>` where common heights are:
- Full chart: 320–380px
- Compact chart: 240–280px

#### Data Color Palette

For multi-series charts, use the accent colors in order:

1. `#3b82f6` — Blue (primary series)
2. `#10b981` — Green
3. `#f59e0b` — Amber
4. `#ef4444` — Red
5. `#8b5cf6` — Purple
6. `#06b6d4` — Cyan
7. `#ec4899` — Pink

Budget / reference lines use `#64748b` (muted gray) with `strokeDasharray="5 5"`.

---

### 2.13 Progress Bars

Used for margin profiles, revenue rankings, expense breakdowns, and gross margin waterfalls.

#### Standard Progress Bar

```html
<div class="w-full bg-[#0a0e1a] rounded-full h-2">
  <div class="h-2 rounded-full" style="width: 65%; background: #10b981;"></div>
</div>
```

- Track: deepest surface (`#0a0e1a`), fully rounded
- Fill: semantic color matching the metric
- Fill width computed from data (capped at 100%)

#### Size Variants

| Variant | Height | Usage                                              |
| ------- | ------ | -------------------------------------------------- |
| Thin    | `h-1.5`| Revenue stream rankings, compact lists             |
| Default | `h-2`  | Margin profiles, expense subcategory bars          |
| Medium  | `h-3`  | COGS waterfall items                               |
| Thick   | `h-4`  | Top-level totals (Revenue bar, Gross Profit bar)   |

#### Conditional Fill Colors

For expense/budget comparison bars, use dynamic color based on status:

```tsx
background: actual > budget ? '#ef4444' : '#10b981'
// Red if over budget, green if under
```

---

### 2.14 Page Headers

Most pages follow a consistent header pattern with title, subtitle, and optional action pills.

#### Standard Page Header

```html
<div class="flex items-center justify-between">
  <div>
    <h2 class="text-lg font-semibold text-white">Page Title</h2>
    <p class="text-sm text-gray-500">Descriptive subtitle for context</p>
  </div>
  <div class="flex gap-2">
    <!-- Action pills / badges -->
    <span class="px-3 py-1 bg-blue-500/15 text-blue-400 text-xs rounded-full
                 border border-blue-500/30">Entity Badge</span>
  </div>
</div>
```

#### Page Header with Icon

Used for tool pages like Scenario Modeler:

```html
<div class="flex items-center gap-3">
  <div class="p-2.5 rounded-xl bg-purple-500/15 text-purple-400">
    <SlidersHorizontal size={20} />
  </div>
  <div>
    <h2 class="text-lg font-semibold text-white">Tool Name</h2>
    <p class="text-sm text-gray-500">Supporting description</p>
  </div>
</div>
```

#### Page Header with Alert Counts

Used on the Cash Flow Tracker:

```html
<div class="flex gap-3">
  <div class="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 text-red-400
              text-xs rounded-full border border-red-500/20">
    <AlertTriangle size={12} /> 3 Pitfalls
  </div>
  <div class="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-400
              text-xs rounded-full border border-emerald-500/20">
    <TrendingUp size={12} /> 2 Financing Opportunities
  </div>
</div>
```

---

### 2.15 Interactive Drill-Down Panels

Used in Revenue Analysis, Expense Analysis, and Cash Flow Tracker. A card whose content changes based on the user's selection elsewhere on the page.

#### Pattern

```html
<Card
  title={selected ? `${selected.name} — Detail` : 'Select an Item'}
  subtitle={selected ? 'Contextual info' : 'Click on a row or chart element'}
>
  {selected ? (
    <div><!-- Detail content --></div>
  ) : (
    <div class="flex items-center justify-center h-[280px] text-gray-500 text-sm">
      Click an item to view details
    </div>
  )}
</Card>
```

**Rules:**
- Card title dynamically updates to reflect what's selected
- Subtitle provides contextual info (e.g., date range)
- Empty state is a centered prompt (no icon, just text)
- Standard height: `h-[280px]` or `h-[300px]` for consistency with adjacent charts

---

### 2.16 Recommendation Cards

A specialized card variant used on the Recommendations page.

```html
<div class="rounded-xl border p-5 bg-[#1a2235] border-amber-500/30">
  <!-- Header: priority badge + category + effort -->
  <div class="flex items-start justify-between mb-3">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase
                   text-amber-400 bg-amber-500/15 border-amber-500/30">
        short-term
      </span>
      <span class="text-xs text-gray-500">Category</span>
    </div>
    <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold
                 text-emerald-400 bg-emerald-500/15">
      low effort
    </span>
  </div>

  <!-- Title with icon -->
  <h4 class="text-sm font-semibold text-white mb-2 flex items-center gap-2">
    <Lightbulb size={14} class="text-amber-400" />
    Recommendation Title
  </h4>

  <!-- Description -->
  <p class="text-xs text-gray-400 mb-4 leading-relaxed">Description text...</p>

  <!-- Impact sub-section -->
  <div class="flex items-start gap-2 bg-[#0a0e1a] rounded-lg p-3">
    <ArrowRight size={12} class="text-blue-400 mt-0.5 shrink-0" />
    <div>
      <p class="text-[10px] font-semibold uppercase text-gray-500 mb-0.5">Expected Impact</p>
      <p class="text-xs text-gray-300">Impact description</p>
    </div>
  </div>

  <!-- Optional: Savings sub-section -->
  <div class="flex items-start gap-2 bg-emerald-500/5 rounded-lg p-3 mt-2">
    <DollarSign size={12} class="text-emerald-400 mt-0.5 shrink-0" />
    <div>
      <p class="text-[10px] font-semibold uppercase text-gray-500 mb-0.5">Potential Savings</p>
      <p class="text-xs text-emerald-400">$50K annually</p>
    </div>
  </div>
</div>
```

**Border color** matches the recommendation's priority (red/amber/blue/purple at 30% opacity).

---

### 2.17 Info Panels

Used inside modals and forms to display structured reference information.

```html
<div class="bg-[#0a0e1a] border border-[#2a3654] rounded-lg p-4">
  <h3 class="text-sm font-medium text-gray-300 mb-2">Panel Title</h3>
  <ul class="text-xs text-gray-500 space-y-1">
    <li>&bull; <span class="text-gray-400">Term</span> &mdash; Description</li>
  </ul>
</div>
```

- Deepest background surface (`#0a0e1a`)
- Standard border, `rounded-lg`, 16px padding
- Title: 14px medium gray-300
- List items: 12px gray-500 with gray-400 terms

---

### 2.18 Color Dot Legends

Used below charts to label data series. Two variants:

#### Inline Legend Row (below chart)

```html
<div class="flex gap-6 mt-3 text-xs text-gray-500">
  <span class="flex items-center gap-2">
    <span class="w-3 h-3 rounded-full bg-red-500"></span> Pitfall Week
  </span>
  <span class="flex items-center gap-2">
    <span class="w-3 h-3 rounded-full bg-emerald-500"></span> Opportunity
  </span>
</div>
```

- Dot: `w-3 h-3 rounded-full` (12px)
- Text: 12px gray-500
- Horizontal layout with `gap-6`

#### Interactive Legend List (inside card)

```html
<div class="space-y-1.5 mt-2">
  <div class="flex items-center justify-between text-xs px-2 py-1 rounded
              cursor-pointer hover:bg-[#1f2a42]">
    <div class="flex items-center gap-2">
      <div class="w-2.5 h-2.5 rounded-full" style="background: #3b82f6"></div>
      <span class="text-gray-300">Series Name</span>
    </div>
    <span class="text-gray-400">42.5%</span>
  </div>
</div>
```

- Dot: `w-2.5 h-2.5 rounded-full` (10px)
- Clickable with hover state and selected state (`bg-blue-500/10`)
- Shows name + percentage

---

### 2.19 Sticky Table Columns

For wide tables that scroll horizontally (e.g., 13-Week Cash Flow), pin the first column:

```html
<th class="... sticky left-0 bg-[#111827]">Week</th>
<!-- In body rows: -->
<td class="... sticky left-0 bg-[#1a2235]">W1</td>
```

- Use `sticky left-0` with an explicit background to prevent content bleeding through
- Header background matches header tint (`#111827`)
- Body background matches card surface (`#1a2235`)

---

### 2.20 Conditional Row Tinting

Table rows can be tinted based on data status:

```html
<!-- Pitfall / danger row -->
<tr class="... bg-red-500/5">

<!-- Opportunity / positive row -->
<tr class="... bg-emerald-500/5">

<!-- Selected row -->
<tr class="... ring-1 ring-blue-500/50">
```

- Use `/5` (5% opacity) for subtle background tints — never brighter
- Selected state uses a 1px ring at 50% opacity instead of background color
- Hover effect (`hover:bg-[#1f2a42]`) still applies on top of tints

---

### 2.21 Table Status Indicator Dots

Simple colored dots used in table status columns:

```html
<span class="inline-block w-2 h-2 rounded-full bg-emerald-400"></span> <!-- On budget -->
<span class="inline-block w-2 h-2 rounded-full bg-red-400"></span>     <!-- Over budget -->
```

- 8px diameter, fully rounded
- Emerald for favorable, red for unfavorable
- Centered in the table cell

---

## 3. Responsive Behavior

### 3.1 Breakpoints

The application uses Tailwind CSS default breakpoints:

| Breakpoint | Min Width | Usage                  |
| ---------- | --------- | ---------------------- |
| `sm`       | 640px     | Small phones landscape |
| `md`       | 768px     | Tablets                |
| `lg`       | 1024px    | Small desktops         |
| `xl`       | 1280px    | Standard desktops      |
| `2xl`      | 1536px    | Large monitors         |

### 3.2 Layout Changes by Breakpoint

#### Sidebar Navigation

| Viewport     | Behavior                                                        |
| ------------ | --------------------------------------------------------------- |
| Desktop (lg+)| Fixed left sidebar, 220px expanded / 60px collapsed             |
| Tablet (md)  | Sidebar collapses to icon-only (60px) by default                |
| Mobile (<md) | Sidebar hidden; replace with fixed bottom nav bar               |

#### Main Content Area

| Viewport     | Behavior                                                        |
| ------------ | --------------------------------------------------------------- |
| Desktop      | `ml-[220px]` or `ml-[60px]` (based on sidebar state)           |
| Mobile       | Full width (`ml-0`), no sidebar offset                          |

#### KPI Cards Row

| Viewport     | Grid                                                            |
| ------------ | --------------------------------------------------------------- |
| Desktop (lg) | 6 columns: `grid-cols-6`                                        |
| Tablet (md)  | 3 columns: `grid-cols-3`                                        |
| Mobile       | 2 columns: `grid-cols-2`                                        |

#### Chart + Sidebar Layouts

| Viewport     | Grid                                                            |
| ------------ | --------------------------------------------------------------- |
| Desktop (lg) | 2/3 + 1/3 split: `lg:grid-cols-3` with `lg:col-span-2`         |
| Mobile       | Single column stack: `grid-cols-1`                              |

#### Two-Column Card Grids

| Viewport     | Grid                                                            |
| ------------ | --------------------------------------------------------------- |
| Desktop (lg) | Side by side: `lg:grid-cols-2`                                  |
| Mobile       | Stacked: `grid-cols-1`                                          |

#### Summary Stat Rows

| Viewport     | Grid                                                            |
| ------------ | --------------------------------------------------------------- |
| Desktop (md) | 4 columns: `md:grid-cols-4`                                     |
| Mobile       | 2 columns: `grid-cols-2`                                        |

#### Tables

| Viewport     | Behavior                                                        |
| ------------ | --------------------------------------------------------------- |
| Desktop      | Full table visible                                              |
| Mobile       | Horizontal scroll via `overflow-x-auto` on the table container  |

#### Scenario Modeler

| Viewport     | Grid                                                            |
| ------------ | --------------------------------------------------------------- |
| Desktop (lg) | Sidebar inputs (1 col) + results area (3 cols): `lg:grid-cols-4`|
| Mobile       | Single column stack, inputs above results                       |

---

## 4. Accessibility

### 4.1 Focus Rings

All interactive elements should have visible focus indicators for keyboard navigation.

**Default browser focus ring** is preserved (do not add `outline-none` globally). For custom-styled inputs that use `focus:outline-none`, a `focus:border-blue-500` replacement is provided.

**Recommended focus styles for custom elements:**

```css
/* For buttons and interactive elements */
focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0a0e1a]
```

- Ring color: `blue-500` (primary accent)
- Ring width: 2px
- Ring offset: 2px with dark background offset color
- Ensures focus is visible on all dark surfaces

**Sidebar nav items** should include focus-visible styling:

```html
<button class="... focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
               focus-visible:ring-offset-[#111827]">
```

### 4.2 Color Contrast

The design uses a dark theme. Key contrast ratios to maintain:

| Text               | Foreground | Background | Approximate Ratio | WCAG Level |
| ------------------ | ---------- | ---------- | ----------------- | ---------- |
| Primary text       | `#f1f5f9`  | `#0a0e1a`  | 16.5:1            | AAA        |
| Secondary text     | `#94a3b8`  | `#0a0e1a`  | 7.1:1             | AAA        |
| Muted text         | `#64748b`  | `#0a0e1a`  | 4.1:1             | AA         |
| Card text          | `#f1f5f9`  | `#1a2235`  | 12.5:1            | AAA        |
| Gray-500 on card   | `#6b7280`  | `#1a2235`  | 3.7:1             | AA (large) |

**Rules:**

- Never use text colors lighter than `gray-500` (`#6b7280`) on card backgrounds for meaningful content.
- Decorative or supplementary text (like "target: 62%") may use `gray-500` at large sizes only.
- Semantic colors (red, green, amber) are used at the 400 shade for sufficient contrast on dark backgrounds.
- Do not rely solely on color to convey information — always pair with icons, text labels, or patterns (e.g., `TrendingUp` icon + green text + "+5.2%" label).

### 4.3 Keyboard Navigation

#### Tab Order

- Follows DOM order: sidebar navigation items → main content → footer
- Sidebar collapse toggle and settings button are tabbable
- Modal traps focus when open (Tab cycles within the modal)

#### Expected Keyboard Interactions

| Element          | Key            | Action                              |
| ---------------- | -------------- | ----------------------------------- |
| Buttons          | `Enter`/`Space`| Activate                            |
| Nav items        | `Enter`/`Space`| Switch to that tab                  |
| Modal            | `Escape`       | Close modal                         |
| Range slider     | `Arrow keys`   | Adjust value                        |
| Table rows       | `Enter`        | Select / expand row (when clickable)|
| Dropdown/Select  | `Arrow keys`   | Navigate options                    |

#### Skip Link (Convention)

Add a skip-to-content link as the first focusable element:

```html
<a href="#main-content"
   class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60]
          focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg
          focus:text-sm focus:font-medium">
  Skip to main content
</a>
```

### 4.4 Screen Reader Considerations

#### Semantic HTML

- Use `<nav>`, `<main>`, `<aside>`, `<footer>` landmarks as already implemented.
- Tables use `<thead>` and `<th>` for proper header association.
- Buttons use native `<button>` elements (not `<div>` with click handlers).

#### ARIA Attributes

| Scenario               | Attribute                                        |
| ---------------------- | ------------------------------------------------ |
| Sidebar collapse       | `aria-expanded="true/false"` on toggle button    |
| Active nav item        | `aria-current="page"` on the active tab button   |
| Modal dialog           | `role="dialog"` + `aria-modal="true"` + `aria-labelledby` |
| Icon-only buttons      | `aria-label="descriptive text"` (or `title`)     |
| Loading states         | `aria-busy="true"` on the loading container      |
| Status messages        | `role="status"` + `aria-live="polite"` for toasts|
| Error messages         | `role="alert"` for critical errors               |
| Charts                 | `aria-label` with text summary of chart data     |
| Variance badges        | `aria-label="+5.2% favorable variance"`          |

#### Icon Accessibility

All icons from `lucide-react` are decorative by default. When an icon is the only content of a button:

```html
<button aria-label="Close dialog" class="p-1 text-gray-400 hover:text-white">
  <X size={20} aria-hidden="true" />
</button>
```

- Add `aria-label` to the button
- Add `aria-hidden="true"` to the icon SVG

#### Live Regions

For dynamic content updates (e.g., scenario modeler results, connection status):

```html
<div aria-live="polite" aria-atomic="true">
  <!-- Content that updates dynamically -->
  Connected successfully!
</div>
```

---

## 5. Data Formatting & Number Standards

Consistent number formatting is critical for a finance dashboard. All formatting
utilities live in `src/utils/formatters.ts`.

### 5.1 Currency

| Context                | Format             | Example        | Function                      |
| ---------------------- | ------------------ | -------------- | ----------------------------- |
| Table cells            | Full dollar, no cents | `$1,234,567` | `formatCurrency(value)`       |
| KPI cards / compact    | Abbreviated        | `$1.2M`, `$45K`| `formatCurrency(value, true)` |
| Negative amounts       | Minus prefix       | `-$23,456`     | Intl.NumberFormat handles sign|
| Variance (favorable)   | Plus prefix         | `+$12,345`     | Manual `+` prefix             |

**Rules:**
- Always use USD (`$`) — no currency code suffix
- No decimal places for whole dollar amounts
- Compact format uses `K` (thousands) and `M` (millions) with 1 decimal
- Right-align all currency values in tables

### 5.2 Percentages

| Context            | Format             | Example     | Function                  |
| ------------------ | ------------------ | ----------- | ------------------------- |
| Variance badges    | ±, 1 decimal       | `+5.2%`     | `formatPercent(value)`    |
| Margin displays    | 1 decimal           | `60.0%`     | `value.toFixed(1) + '%'` |
| Table variance col | ±, 1 decimal       | `-2.3%`     | `formatPercent(value)`    |

**Rules:**
- Positive variances always show `+` prefix
- 1 decimal place standard, never 0 or 2+
- Right-align in tables

### 5.3 Ratios & Multiples

- Display with 2 decimal places and `x` suffix: `1.82x`
- Used for Current Ratio, Debt-to-Equity, etc.

### 5.4 Dates & Periods

- Month labels in charts: three-letter abbreviation (`Jan`, `Feb`, etc.)
- Period labels: `For the period ending December 2025`
- Timestamps (footer): `new Date().toLocaleString()` — system locale
- Week labels: `W1`, `W2`, etc. with date range (`Jan 6 — Jan 10`)

### 5.5 Number Alignment in Tables

- All numeric columns: `text-right`
- Currency columns: consistent width via `w-24` utility
- Variance columns: consistent width via `w-24`
- Use tabular-nums (font-variant-numeric) if available for column alignment

---

## 6. Motion & Animation

### 6.1 Transitions

All interactive state changes use CSS transitions:

| Property           | Duration | Easing  | Tailwind                        |
| ------------------ | -------- | ------- | ------------------------------- |
| Color changes      | 150ms    | ease    | `transition-colors`             |
| Layout / size      | 200ms    | ease    | `transition-all duration-200`   |
| Sidebar collapse   | 200ms    | ease    | `transition-all duration-200`   |

**Rule:** Never exceed 200ms for UI transitions. The dashboard should feel snappy and responsive — finance users expect immediacy.

### 6.2 Animations

| Animation         | Tailwind          | Usage                               |
| ----------------- | ----------------- | ----------------------------------- |
| Skeleton pulse    | `animate-pulse`   | Loading placeholder shimmer         |
| Spinner rotation  | `animate-spin`    | `Loader2` icon while loading        |
| Slide-in right    | custom keyframes  | Toast notifications, slide-over panels |

#### Custom Keyframes (add to CSS if needed)

```css
@keyframes slide-in-right {
  from { transform: translateX(100%); opacity: 0; }
  to   { transform: translateX(0); opacity: 1; }
}
.animate-slide-in-right {
  animation: slide-in-right 200ms ease-out;
}

@keyframes fade-out {
  from { opacity: 1; }
  to   { opacity: 0; }
}
.animate-fade-out {
  animation: fade-out 150ms ease-in forwards;
}
```

### 6.3 Animation Principles

- **No animation on initial page load** — data renders instantly, no entrance effects
- **Transitions on interaction only** — hover, click, focus state changes
- **Respect prefers-reduced-motion** — wrap animations in `@media (prefers-reduced-motion: no-preference)`
- **Charts**: Recharts handles its own animation. Disable chart entrance animation on page switches for speed (`isAnimationActive={false}` after first render)

---

## 7. Professional Trust & UX Principles

This section defines design principles that make the dashboard feel professional
and trustworthy — essential for a finance tool used by freelancers and small
business owners managing real money.

### 7.1 Credibility Signals

- **Precision in numbers** — Never round ambiguously. If a margin is 60.03%, show `60.0%` not `60%`. Precision signals competence.
- **Consistent formatting** — Every dollar amount, percentage, and date on the same page follows the same format. Mixed formats erode trust.
- **Source attribution** — The footer shows data source ("Sheets Connected" vs. "Demo Data") and last refresh timestamp. Users should always know where data comes from.
- **No fake data in production** — Demo data is clearly labeled with an amber "Demo Data" indicator. The UI never hides that it's showing sample numbers.

### 7.2 Data Density

Finance dashboards should be **information-dense without feeling cluttered**:

- **Cards over paragraphs** — Present numbers in structured cards, not prose
- **Tables for detail, charts for trends** — Every chart-heavy section pairs with a detailed table below it
- **Compact spacing for financial tables** — Use `py-2.5 px-4` (not `py-4 px-6`) to show more rows without scrolling
- **Horizontal scroll over truncation** — Never truncate financial numbers. Use `overflow-x-auto` and let the table be as wide as it needs to be
- **6 KPIs visible at a glance** — The executive summary row shows all key metrics without scrolling on desktop

### 7.3 Visual Hierarchy for Finance

1. **KPI cards** (biggest numbers, top of page) — what's the headline?
2. **Charts** (trends and distributions) — what's the story?
3. **Tables** (exact numbers with variance) — what are the details?
4. **Insights / recommendations** (prose + actionable badges) — what should I do?

This top-to-bottom flow is maintained on every page.

### 7.4 Color Meaning Consistency

**Never break the color-to-meaning mapping:**

| Color    | Always Means                        | Never Means         |
| -------- | ----------------------------------- | ------------------- |
| Green    | Favorable, positive, under budget   | Danger, attention   |
| Red      | Unfavorable, negative, over budget  | Success, go-ahead   |
| Amber    | Warning, caution, moderate concern  | Success, info       |
| Blue     | Primary action, neutral data, info  | Danger, error       |
| Purple   | Accent, branding, supplementary     | Error, warning      |

The **inverted variance** pattern (where negative is good — e.g., expenses under budget) must be handled explicitly in code via the `inverted` prop on `VarianceBadge`, never by swapping colors.

### 7.5 Error & Edge Case UX

Finance users expect reliability. Handle every state:

| State                   | What to show                                            |
| ----------------------- | ------------------------------------------------------- |
| Loading                 | Skeleton matching the card shape (never a blank card)   |
| No data (first use)     | Friendly empty state with setup instructions            |
| Partial data            | Show what's available, gray out missing sections        |
| API/connection error    | Red error with retry button, preserve last known data   |
| Zero values             | Show `—` (em dash) not `$0` for genuinely empty fields  |
| Negative net income     | Red text, red icon — make it unmissable                 |
| All items at zero var.  | Show "All on Budget" positive confirmation              |

### 7.6 Responsive Priorities

When screen space shrinks, prioritize in this order:

1. **KPI headline numbers** — always visible, never truncated
2. **Table data** — allow horizontal scroll, never hide columns
3. **Charts** — stack vertically, reduce height if needed
4. **Legends and subtitles** — can be collapsed or hidden on mobile
5. **Sidebar labels** — collapse to icons-only first

### 7.7 Print & Export Considerations

When implementing print/export features:

- Use `@media print` to switch to a white background with dark text
- Hide sidebar navigation, footer, and interactive controls
- Ensure charts render as static images (Recharts supports this)
- Add page headers with company name, report title, and generated date
- Include "Generated from Neovation FP&A Dashboard" attribution

### 7.8 Dark Theme & Future Light Mode

The dashboard is **dark-first** by design. The JOY module interface accepts a `theme` prop
(`'dark' | 'light'`) for future light mode support.

When implementing light mode:

- Swap CSS custom properties (all `--neo-*` values)
- Background: white (`#ffffff`) → card: `#f8fafc` → border: `#e2e8f0`
- Text: dark grays instead of light grays
- Semantic colors remain the same hue but shift to 600/700 shades for contrast
- Never allow a mixed mode — entire UI switches atomically

---

## Appendix: Icon Library

The dashboard uses [Lucide React](https://lucide.dev/) for all icons. Common icon sizes:

| Context           | Size |
| ----------------- | ---- |
| Nav items         | 18px |
| KPI card icons    | 20px |
| Button icons      | 14px |
| Badge/inline icons| 10–12px |
| Empty state icons | 40px |
| Close buttons     | 20px |

## Appendix: Utility Classes Quick Reference

Frequently used Tailwind class combinations in the dashboard:

```
Card surface:     bg-[#1a2235] border border-[#2a3654] rounded-xl
Page background:  bg-[#0a0e1a]
Sidebar surface:  bg-[#111827]
Hover row:        hover:bg-[#1f2a42]
Section spacing:  space-y-6
Grid gaps:        gap-4 (compact) / gap-6 (standard)
Transition:       transition-colors / transition-all duration-200
```
