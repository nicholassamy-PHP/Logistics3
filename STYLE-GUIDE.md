# Neovation FP&A Dashboard — Style Guide

> Visual identity, component patterns, responsive behavior, and accessibility
> standards for the Neovation Finance Dashboard.

---

## Table of Contents

1. [Brand & Visual Identity](#1-brand--visual-identity)
2. [Component Patterns](#2-component-patterns) — 18 patterns documented
3. [Responsive Behavior](#3-responsive-behavior)
4. [Accessibility](#4-accessibility)
5. [Interaction States Matrix](#5-interaction-states-matrix)
6. [Design Philosophy & Tone](#6-design-philosophy--tone)
7. [Data Presentation & Number Formatting](#7-data-presentation--number-formatting)
8. [Animation & Transitions](#8-animation--transitions)
9. [Copy & Microcopy Guidelines](#9-copy--microcopy-guidelines)
10. [Z-Index Scale](#10-z-index-scale)
11. [Touch Targets & Mobile Ergonomics](#11-touch-targets--mobile-ergonomics)
12. [Scrollbar Styling](#12-scrollbar-styling)
13. [Print & Export Considerations](#13-print--export-considerations)
14. [Page Composition Template](#14-page-composition-template)

---

## 1. Brand & Visual Identity

### 1.1 Color System

The dashboard uses a **dark-first** palette defined as CSS custom properties in
`:root`. All colors reference Tailwind's utility classes or these tokens.

#### Backgrounds

| Token                  | Value     | Usage                              |
| ---------------------- | --------- | ---------------------------------- |
| `--neo-bg-primary`     | `#0a0e1a` | Page background, deep recessed BGs |
| `--neo-bg-secondary`   | `#111827` | Header, footer, sidebar panels     |
| `--neo-bg-card`        | `#1a2235` | Card surfaces, modal surfaces      |
| `--neo-bg-card-hover`  | `#1f2a42` | Card/row hover states              |

#### Borders

| Token          | Value     | Usage                               |
| -------------- | --------- | ----------------------------------- |
| `--neo-border` | `#2a3654` | Card borders, dividers, separators  |

#### Text

| Token                  | Value     | Usage                                  |
| ---------------------- | --------- | -------------------------------------- |
| `--neo-text-primary`   | `#f1f5f9` | Headings, primary body text            |
| `--neo-text-secondary` | `#94a3b8` | Axis labels, supporting copy           |
| `--neo-text-muted`     | `#64748b` | Timestamps, captions, disabled text    |

#### Accent / Semantic Colors

| Name    | Hex       | CSS Token              | Role                                |
| ------- | --------- | ---------------------- | ----------------------------------- |
| Blue    | `#3b82f6` | `--neo-accent-blue`    | **Primary action**, links, active nav items |
| Green   | `#10b981` | `--neo-accent-green`   | **Success**, positive variance, connected status |
| Red     | `#ef4444` | `--neo-accent-red`     | **Error / Destructive**, negative variance, critical risk |
| Amber   | `#f59e0b` | `--neo-accent-amber`   | **Warning**, medium risk, COGS indicators |
| Purple  | `#8b5cf6` | `--neo-accent-purple`  | Scenario modeling, net margin, long-term priority |
| Cyan    | `#06b6d4` | `--neo-accent-cyan`    | Supplementary chart series          |
| Pink    | `#ec4899` | `--neo-accent-pink`    | Supplementary chart series          |
| Orange  | `#f97316` | (Tailwind `orange-500`)| High severity risk                  |

#### Semantic Severity Scale

Used for risk badges, priority indicators, and alert borders:

```
Critical  →  red-400 / red-500     bg: red-500/15     border: red-500/30
High      →  orange-400 / orange-500  bg: orange-500/15  border: orange-500/30
Medium    →  amber-400 / amber-500   bg: amber-500/15   border: amber-500/30
Low       →  blue-400 / blue-500    bg: blue-500/15    border: blue-500/30
```

#### Color Application Rules

- **10–15% opacity fills** (`bg-blue-500/10`, `bg-emerald-500/15`) for tinted
  backgrounds — never full-opacity colored backgrounds.
- **400-level accent** for text on dark surfaces (e.g., `text-emerald-400`).
- **Positive = emerald, Negative = red** everywhere (variance badges, trend
  arrows, delta text). When a metric is inverted (e.g., expenses), the logic
  flips but the color semantics stay consistent.

---

### 1.2 Typography

#### Font Stack

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

**Inter** is loaded from Google Fonts with weights **300–700**. The system font
stack serves as fallback.

#### Type Scale

| Element                  | Size / Weight                          | Tailwind Class              |
| ------------------------ | -------------------------------------- | --------------------------- |
| Page heading (rare)      | 18px / semibold (600)                  | `text-lg font-semibold`     |
| Card title               | 14px / semibold (600)                  | `text-sm font-semibold`     |
| Card subtitle            | 12px / normal (400)                    | `text-xs text-gray-500`     |
| KPI large value          | 24px / bold (700)                      | `text-2xl font-bold`        |
| KPI secondary value      | 20px / bold (700)                      | `text-xl font-bold`         |
| Body / table cell        | 14px / medium (500)                    | `text-sm font-medium`       |
| Supporting text          | 12px / normal (400)                    | `text-xs`                   |
| Micro labels / tags      | 10px / semibold (600)                  | `text-[10px] font-semibold` |
| Nav item                 | 12px / medium (500)                    | `text-[12px] font-medium`   |

#### Typography Rules

- **Antialiasing** is forced on: `-webkit-font-smoothing: antialiased`.
- Headings use `text-white` (pure white) for maximum contrast on dark cards.
- Numeric values in KPIs and tables use `font-bold` to create visual hierarchy.
- Use `uppercase tracking-wider` only for micro section headers
  (e.g., "IMPACT", "RECOMMENDATION").

---

### 1.3 Spacing System

The dashboard follows **Tailwind's default 4px base** spacing scale:

| Token  | Value | Common Usage                               |
| ------ | ----- | ------------------------------------------ |
| `1`    | 4px   | Tight inline gaps (icon + label)           |
| `1.5`  | 6px   | Nav item gaps, badge icon spacing          |
| `2`    | 8px   | Compact padding (badges, mini cards)       |
| `2.5`  | 10px  | Icon container padding                     |
| `3`    | 12px  | List item spacing, button gaps             |
| `4`    | 16px  | Grid gaps (KPI cards), horizontal padding  |
| `5`    | 20px  | Standard card padding (`p-5`)              |
| `6`    | 24px  | Section spacing (`space-y-6`), page padding (`px-6 py-6`) |
| `8`    | 32px  | Large gaps between table columns           |

#### Layout Constants

| Property             | Value                         |
| -------------------- | ----------------------------- |
| Header height        | `48px` (fixed)                |
| Max content width    | `1920px`                      |
| Page horizontal pad  | `24px` (`px-6`)               |
| Content top offset   | `calc(48px + 1.5rem)` (header + gap) |

#### Grid Patterns

- **KPI row**: `grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4`
- **2-column split**: `grid-cols-1 lg:grid-cols-2 gap-6`
- **1/3 + 2/3 split**: `grid-cols-1 lg:grid-cols-3 gap-6` with `lg:col-span-2`
- **1/4 + 3/4 split**: `grid-cols-1 lg:grid-cols-4 gap-6` with `lg:col-span-3`
- **3-column equal**: `grid-cols-1 md:grid-cols-3 gap-6`
- **Vertical section spacing**: `space-y-6` between all major sections

---

### 1.4 Border Radius

| Shape              | Radius               | Tailwind        |
| ------------------ | -------------------- | --------------- |
| Cards & modals     | 12px                 | `rounded-xl`    |
| Buttons & inputs   | 8px                  | `rounded-lg`    |
| Badges / pills     | 9999px               | `rounded-full`  |
| Bar chart bars     | 4px top corners      | `radius={[4,4,0,0]}` |
| Progress bars      | 9999px               | `rounded-full`  |
| Scrollbar thumb    | 3px                  | `border-radius: 3px` |

---

### 1.5 Shadows & Effects

- **Cards**: No box-shadow by default (borders provide definition).
- **Modals**: `shadow-2xl` + `backdrop-blur-sm` on the overlay.
- **Tooltips (Recharts)**: `box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4)`.
- **Gradients**: Logo uses `bg-gradient-to-br from-blue-500 to-purple-600`.
  Chart area fills use SVG `<linearGradient>` fading accent to transparent.

---

## 2. Component Patterns

### 2.0 Page Header Pattern

Every dashboard page starts with a consistent header block:

```tsx
<div className="flex items-center justify-between">
  <div>
    <h2 className="text-lg font-semibold text-white">Page Title</h2>
    <p className="text-sm text-gray-500">Subtitle or date context</p>
  </div>
  {/* Optional: action badges, buttons, or status pills */}
  <div className="flex gap-2">
    <span className="px-3 py-1 bg-blue-500/15 text-blue-400 text-xs rounded-full border border-blue-500/30">
      Badge Label
    </span>
  </div>
</div>
```

Variants:
- **With icon prefix**: Add `p-2.5 rounded-xl bg-{color}-500/15 text-{color}-400`
  icon container left of the title block (see Scenario Modeler).
- **With action buttons**: Right-align primary/secondary buttons (see Scenario
  Modeler "Reset" + "Export").
- **With status pills**: Right-align colored badge pills (see Cash Flow
  Tracker "2 Pitfalls" + "3 Financing Opportunities").

---

### 2.1 Buttons

#### Primary Button

```
bg-blue-600 text-white rounded-lg text-sm font-medium
hover:bg-blue-700 transition-colors
px-4 py-2
```

Used for main CTAs: "Test & Connect", "Export".

#### Secondary / Outline Button

```
bg-[#1a2235] border border-[#2a3654] text-gray-300 rounded-lg text-sm
hover:border-gray-500 transition-colors
px-4 py-2
```

Used for: "Use Demo Data", "Reset".

#### Destructive Button

Follow primary pattern but substitute:

```
bg-red-600 hover:bg-red-700 text-white
```

Reserved for irreversible actions (disconnect, delete).

#### Disabled State

```
disabled:opacity-50 disabled:cursor-not-allowed
```

Applied via the `disabled` HTML attribute. No separate color — just reduced
opacity.

#### Loading State

Nest a spinning icon inside the button and swap the label:

```tsx
<button disabled={loading}>
  {loading && <Loader2 size={14} className="animate-spin" />}
  {loading ? 'Testing...' : 'Test & Connect'}
</button>
```

The button becomes disabled while loading. Use `lucide-react` `Loader2` with
`animate-spin`.

#### Icon Buttons

Square or near-square touch targets for toolbars:

```
p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-[#1a2235]
transition-colors
```

#### Button with Icon + Label

```tsx
<button className="flex items-center gap-2 px-4 py-2 ...">
  <RotateCcw size={14} /> Reset
</button>
```

Icons are always **14–16px** inside buttons.

---

### 2.2 Forms

#### Text Inputs

```
w-full px-3 py-2 bg-[#0a0e1a] border border-[#2a3654] rounded-lg
text-white placeholder-gray-500 text-sm
focus:outline-none focus:border-blue-500
```

- Dark recessed background (`#0a0e1a`).
- Blue border on focus.
- Placeholder in `gray-500`.

#### Labels

```
block text-sm font-medium text-gray-300 mb-1
```

Always above the input. 4px gap via `mb-1`.

#### Helper / Hint Text

```
text-xs text-gray-500 mt-1
```

Below the input. Inline `<code>` uses `text-gray-400`.

#### Validation Errors

Use the error alert pattern (see [Toast / Alerts](#27-toast-notifications)):

```
text-sm text-red-400 bg-red-500/5 border border-red-500/15 rounded-lg px-4 py-3
```

Prepend with `XCircle` icon.

#### Required Indicators

Not currently styled with asterisks. When needed, append a red asterisk to the
label:

```tsx
<label className="block text-sm font-medium text-gray-300 mb-1">
  Spreadsheet ID <span className="text-red-400">*</span>
</label>
```

#### Range Sliders

Custom styled via inline `background` linear-gradient. Track: `#1a2235`.
Filled region: accent color at 40% opacity fading to full. Labels at min/max
in `text-[10px] text-gray-600`.

#### Toggle / Mode Selector

Two-option card selectors with selected state:

```
Selected:   border-{color}-500/50 bg-{color}-500/10 text-{color}-400
Unselected: border-[#2a3654] bg-[#0a0e1a] text-gray-400 hover:border-gray-500
```

#### Dropdown / Select

Not yet in the codebase. When adding:

```
appearance-none w-full px-3 py-2 pr-10 bg-[#0a0e1a] border border-[#2a3654]
rounded-lg text-white text-sm cursor-pointer
focus:outline-none focus:border-blue-500
```

Add a chevron icon (`ChevronDown`, 14px) positioned `absolute right-3`
inside a relative wrapper. Dropdown menu follows the card surface pattern:
`bg-[#1a2235] border border-[#2a3654] rounded-lg shadow-2xl`.

Menu items: `px-3 py-2 text-sm text-gray-300 hover:bg-[#1f2a42] cursor-pointer`.
Selected item: `text-blue-400 bg-blue-500/10`.

#### Textarea

Not yet in the codebase. When adding:

```
w-full px-3 py-2 bg-[#0a0e1a] border border-[#2a3654] rounded-lg
text-white placeholder-gray-500 text-sm resize-y min-h-[80px]
focus:outline-none focus:border-blue-500
```

Same treatment as text inputs, with `resize-y` and `min-h-[80px]`.

#### Checkbox

Not yet in the codebase. When adding:

```
w-4 h-4 rounded bg-[#0a0e1a] border border-[#2a3654]
checked:bg-blue-600 checked:border-blue-600
focus:ring-2 focus:ring-blue-500/30
```

Label: `text-sm text-gray-300 ml-2 cursor-pointer`.

#### Radio Button

Not yet in the codebase. When adding:

```
w-4 h-4 rounded-full bg-[#0a0e1a] border border-[#2a3654]
checked:border-blue-500 checked:border-[5px]
focus:ring-2 focus:ring-blue-500/30
```

---

### 2.3 Cards

All cards use the `<Card>` shared component.

#### Base Card

```
bg-[#1a2235] border border-[#2a3654] rounded-xl
```

#### Card with Header

Header area: `px-5 py-4 border-b border-[#2a3654]`
- Title: `text-sm font-semibold text-white`
- Subtitle: `text-xs text-gray-500 mt-0.5`
- Optional badge slot aligned right.

Body: `p-5` by default, or `noPadding` prop for full-bleed content (tables,
charts).

#### KPI / Stat Cards

```
bg-[#1a2235] border border-[#2a3654] rounded-xl p-5
hover:border-blue-500/30 transition-colors
```

Layout:
1. **Top row**: Icon badge (left) + change pill (right)
2. **Bottom**: Large value (`text-2xl font-bold text-white`) + label (`text-xs text-gray-400`)

Icon badge: `p-2.5 rounded-lg` with tinted background (`emerald-500/10` or
`red-500/10`) and matching text color.

Change pill: `rounded-full px-2 py-1 text-xs font-medium` with same
positive/negative tinting.

#### Risk / Alert Cards

```
rounded-xl border p-5
```

Border and background tint derived from severity via `getSeverityColor()`:

```
critical: text-red-400    bg-red-500/15    border-red-500/30
high:     text-orange-400  bg-orange-500/15 border-orange-500/30
medium:   text-amber-400   bg-amber-500/15  border-amber-500/30
low:      text-blue-400    bg-blue-500/15   border-blue-500/30
```

Inner detail blocks use `bg-black/20 rounded-lg p-2.5` with micro uppercase
headers.

---

### 2.4 Tables

#### Structure

```html
<table class="w-full text-sm">
  <thead>
    <tr class="text-xs text-gray-500 border-b border-[#2a3654]">
      <th class="text-left pb-3 font-medium">...</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-[#2a3654]/30 hover:bg-[#1f2a42]">
      <td class="py-2.5 text-gray-200 font-medium">...</td>
    </tr>
  </tbody>
</table>
```

#### Header Row

- `text-xs text-gray-500 font-medium` — lightweight, non-intrusive.
- Bottom border: `border-b border-[#2a3654]`.

#### Body Rows

- `text-sm text-gray-200` for primary column, `text-gray-400` for secondary.
- Row hover: `hover:bg-[#1f2a42]`.
- Thin divider: `border-b border-[#2a3654]/30`.
- Row padding: `py-2.5`.

#### Numeric Alignment

Right-align numbers: `text-right`. Positive values in `text-emerald-400`,
negative in `text-red-400`.

#### Sort, Filter, Search

Not yet implemented. When adding:
- **Sort**: Clickable header cells with `cursor-pointer` and a Lucide sort icon
  (`ArrowUpDown`, 12px). Active sort direction shown with `text-blue-400`.
- **Filter**: Dropdown above the table or inline filter chips.
- **Search**: Text input above the table following the standard input style.

#### Pagination

Not yet implemented. When adding:
- Row of page buttons at the bottom of the card.
- Use secondary button style for page numbers, primary for active page.
- Show "Showing X–Y of Z" in `text-xs text-gray-500`.

#### Financial Statement Tables (P&L, Balance Sheet)

A specialized table variant for formal financial reports. Key differences from
standard tables:

**Section headers** (row groups like "REVENUE", "OPERATING EXPENSES"):
```
bg-[#0a0e1a]/50 text-blue-400 font-semibold text-xs uppercase tracking-wider
```
These span the full row — content cells use `colSpan`.

**Total / subtotal rows**:
```
bg-[#111827]/30 font-bold text-white
```

**Indented sub-items**: Apply `paddingLeft` dynamically:
```tsx
style={{ paddingLeft: `${20 + indent * 24}px` }}
```
Level 0 = 20px, Level 1 = 44px, Level 2 = 68px.

**Variance coloring in financial context**: Expense lines invert the
positive/negative logic. Revenue above budget = green. Expenses above budget
= red. Use the `isExpenseLine` check to flip colors.

**Empty cell placeholder**: Use em-dash `—` (not a hyphen) for zero or
unavailable values.

**Spacing rows**: Empty `<tr>` with `py-2` for visual grouping between
sections.

#### Sticky Columns

For wide tables that scroll horizontally (e.g., 13-week cash flow):

```
th/td first column: sticky left-0 bg-[#111827]  (header)
                     sticky left-0 bg-[#1a2235]  (body)
```

The sticky column must have an explicit background to prevent content from
showing through underneath.

#### Conditional Row Highlighting

Rows with special status use subtle background tints:

```
Pitfall / danger:     bg-red-500/5
Opportunity / good:   bg-emerald-500/5
Selected:             ring-1 ring-blue-500/50
```

These combine with `hover:bg-[#1f2a42]` and do not replace it.

#### Empty States

See [Empty States](#29-empty-states) below.

---

### 2.5 Modals and Slide-Over Panels

#### Modal Overlay

```
fixed inset-0 z-[100] flex items-center justify-center
bg-black/60 backdrop-blur-sm
```

Click-to-dismiss is handled via `onClose` prop (currently on the X button
only).

#### Modal Panel

```
bg-[#1a2235] border border-[#2a3654] rounded-2xl
w-full max-w-xl p-6 shadow-2xl
max-h-[90vh] overflow-y-auto
```

- Slightly larger radius (`rounded-2xl`) to distinguish from cards.
- Constrained to 90vh with scroll.
- `shadow-2xl` for elevation.

#### Modal Header

```tsx
<div className="flex items-center justify-between mb-5">
  <h2 className="text-lg font-semibold text-white">Title</h2>
  <button className="p-1 text-gray-400 hover:text-white">
    <X size={20} />
  </button>
</div>
```

#### Slide-Over Panels

Not yet implemented. When adding:
- Animate from right: `fixed inset-y-0 right-0 w-full max-w-md`.
- Same surface/border treatment as modals.
- Add `transition-transform duration-300` for entrance/exit.

---

### 2.6 Navigation

#### Top Navigation Bar (Header)

```
fixed top-0 left-0 right-0 z-50
bg-[#111827] border-b border-[#2a3654]
height: 48px
```

Three zones:
1. **Logo** (left): Gradient square + brand name, separated by `border-r`.
2. **Nav items** (center): Horizontally scrollable row of tab buttons.
3. **Status + settings** (right): Connection indicator + gear icon, separated
   by `border-l`.

#### Nav Item — Default

```
flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg
text-[12px] font-medium whitespace-nowrap
text-gray-400 hover:text-gray-200 hover:bg-[#1a2235]
transition-all
```

#### Nav Item — Active

```
bg-blue-500/15 text-blue-400
```

#### Mobile Bottom Nav

Not yet implemented. When adding:
- `fixed bottom-0 left-0 right-0 z-50 bg-[#111827] border-t border-[#2a3654]`
- Grid of 5 icon-only buttons with label beneath.
- Active item uses `text-blue-400`; inactive uses `text-gray-500`.
- Height: `64px`.

#### Breadcrumbs

Not yet implemented. When adding:
- Place below the header, above page content.
- `text-xs text-gray-500` with `>` or `/` separators.
- Current page in `text-gray-200`.

---

### 2.7 Toast Notifications

The dashboard uses inline status alerts rather than floating toasts. These
appear within the modal or page flow.

#### Success

```
flex items-center gap-2 text-sm text-emerald-400
bg-emerald-500/5 border border-emerald-500/15 rounded-lg px-4 py-3
```

Icon: `CheckCircle2` (16px).

#### Error

```
flex items-start gap-2 text-sm text-red-400
bg-red-500/5 border border-red-500/15 rounded-lg px-4 py-3
```

Icon: `XCircle` (16px, `shrink-0 mt-0.5`).
Optional detail line: `text-xs text-red-400/70 mt-1`.

#### Info

```
bg-blue-500/5 border border-blue-500/15 text-blue-400
```

Icon: `Info` (16px).

#### Warning

```
bg-amber-500/5 border border-amber-500/15 text-amber-400
```

Icon: `AlertTriangle` (16px).

#### Floating Toasts (Future)

When implementing floating toasts:
- Position: `fixed bottom-6 right-6 z-[200]`.
- Same color scheme as inline alerts.
- Add `animate-in` (slide up + fade) and auto-dismiss after 5 seconds.
- Stack vertically with `gap-3`.

---

### 2.8 Loading States

#### Spinner

```tsx
<Loader2 size={14} className="animate-spin" />
```

Used inline within buttons and small indicators. Color inherits from parent
text.

#### Skeleton Placeholders (Future)

When implementing:

```
bg-[#1a2235] animate-pulse rounded-lg
```

- Card skeleton: Full card container with 3–4 `h-4 w-3/4` bars.
- KPI skeleton: `h-8 w-24` for value, `h-3 w-16` for label.
- Chart skeleton: `h-[320px]` rectangle.
- Table skeleton: 5 rows of `h-4` bars at varying widths.

Use `animate-pulse` (Tailwind built-in) for the shimmer effect.

---

### 2.9 Empty States

Not yet globally implemented. When adding:

```tsx
<div className="flex flex-col items-center justify-center py-16 text-center">
  <div className="p-4 rounded-2xl bg-[#1a2235] mb-4">
    <Inbox size={32} className="text-gray-500" />
  </div>
  <h3 className="text-sm font-semibold text-gray-300 mb-1">No data yet</h3>
  <p className="text-xs text-gray-500 max-w-xs">
    Connect your Google Sheet to see live financial data here.
  </p>
  <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
    Connect Sheet
  </button>
</div>
```

- Centered icon (32px, `text-gray-500`) in a rounded container.
- Title + description below.
- Optional CTA button using primary button style.

---

### 2.10 Error States

Not yet globally implemented. When adding:

```tsx
<div className="flex flex-col items-center justify-center py-16 text-center">
  <div className="p-4 rounded-2xl bg-red-500/10 mb-4">
    <AlertTriangle size={32} className="text-red-400" />
  </div>
  <h3 className="text-sm font-semibold text-gray-300 mb-1">Something went wrong</h3>
  <p className="text-xs text-gray-500 max-w-xs mb-4">
    We couldn't load this data. Please check your connection and try again.
  </p>
  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
    Retry
  </button>
</div>
```

Same layout as empty state but with red-tinted icon container and a "Retry"
button.

---

### 2.11 Variance Badges

The `<VarianceBadge>` component is used throughout for percentage deltas.

```
inline-flex items-center gap-1 rounded-full font-medium
```

| Size | Classes          |
| ---- | ---------------- |
| `sm` | `text-xs px-2 py-0.5` |
| `md` | `text-sm px-3 py-1`   |

| State    | Colors                                  |
| -------- | --------------------------------------- |
| Positive | `bg-emerald-500/10 text-emerald-400`    |
| Negative | `bg-red-500/10 text-red-400`            |
| Zero     | `bg-gray-500/10 text-gray-400`          |

Icons: `TrendingUp` / `TrendingDown` / `Minus` at 10px (sm) or 12px (md).

---

### 2.12 Status Badges

General-purpose pill badges for categorical labels (distinct from variance
badges which show numeric deltas).

**Base pattern:**

```
px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase
border
```

**Variants by semantic meaning:**

| Badge         | Text             | Background          | Border              |
| ------------- | ---------------- | ------------------- | ------------------- |
| Critical      | `text-red-400`   | `bg-red-500/15`     | `border-red-500/20` |
| Warning       | `text-amber-400` | `bg-amber-500/15`   | `border-amber-500/20` |
| Success       | `text-emerald-400`| `bg-emerald-500/15`| `border-emerald-500/20` |
| Info / Neutral| `text-blue-400`  | `bg-blue-500/15`    | `border-blue-500/30` |
| Muted         | `text-gray-400`  | `bg-gray-500/15`    | (no border)         |
| Purple accent | `text-purple-400`| `bg-purple-500/15`  | `border-purple-500/30` |

**Larger status pills** (used in page headers for context labels):

```
px-3 py-1 text-xs rounded-full border
```

Example: `"Neovation Ltd."` in blue, `"YTD Actuals"` in purple.

**Status pills with icons** (used in Cash Flow Tracker header):

```tsx
<div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 text-red-400 text-xs rounded-full border border-red-500/20">
  <AlertTriangle size={12} />
  2 Pitfalls
</div>
```

---

### 2.13 Priority & Effort Badges

Used on recommendation cards to indicate urgency and implementation cost.

**Priority** (from `getPriorityColor()`):

| Priority    | Colors                                       |
| ----------- | -------------------------------------------- |
| Immediate   | `text-red-400 bg-red-500/15 border-red-500/30` |
| Short-term  | `text-amber-400 bg-amber-500/15 border-amber-500/30` |
| Medium-term | `text-blue-400 bg-blue-500/15 border-blue-500/30` |
| Long-term   | `text-purple-400 bg-purple-500/15 border-purple-500/30` |

**Effort** (from `getEffortBadge()`):

| Effort   | Colors                                  |
| -------- | --------------------------------------- |
| Low      | `text-emerald-400 bg-emerald-500/15`    |
| Medium   | `text-amber-400 bg-amber-500/15`        |
| High     | `text-red-400 bg-red-500/15`            |

---

### 2.14 Progress Bars

Used for margin visualizations and target comparisons.

```tsx
<div className="w-full bg-[#0a0e1a] rounded-full h-2">
  <div
    className="h-2 rounded-full"
    style={{ width: `${percentage}%`, background: accentColor }}
  />
</div>
```

- Track: `bg-[#0a0e1a] rounded-full`
- Fill: Inline `background` using the relevant accent color hex.
- Heights: `h-2` (standard), `h-1.5` (compact, used in ranking lists).
- Always include a label row above: metric name (left, `text-gray-400`) and
  value + target (right, `text-gray-300`).

---

### 2.15 Detail Panels (Click-to-Reveal)

Used in Cash Flow Tracker: clicking a chart data point populates a detail
panel beside the chart.

**Empty state** (no selection):

```
flex items-center justify-center h-[280px] text-gray-500 text-sm
```

Centered instructional text: "Click a week on the chart to view breakdown".

**Populated state**: Standard card body with nested content blocks:
- Stat pairs in `grid grid-cols-2 gap-3`, each in `bg-[#0a0e1a] rounded-lg p-3`.
- Breakdown lists: label (`text-gray-400 capitalize`) + value (`text-gray-300`),
  each row `flex justify-between text-xs py-1`.
- Section headers: `text-xs text-{color}-400 font-semibold mb-2`.

---

### 2.16 Inline Chart Legends

Positioned below the chart inside the card body:

```tsx
<div className="flex gap-6 mt-3 text-xs text-gray-500">
  <span className="flex items-center gap-2">
    <span className="w-3 h-3 rounded-full bg-red-500" />
    Pitfall Week
  </span>
  ...
</div>
```

- Color swatch: `w-3 h-3 rounded-full` (or `w-2.5 h-2.5` for tighter layouts).
- Label: `text-xs text-gray-400` or `text-gray-500`.
- Spacing: `gap-4` or `gap-6` between items, `mt-2` or `mt-3` below chart.

---

### 2.17 Confirmation Dialogs

Not yet implemented. When adding for destructive actions (disconnect, delete):

```tsx
<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
  <div className="bg-[#1a2235] border border-[#2a3654] rounded-2xl w-full max-w-sm p-6 shadow-2xl">
    <div className="p-3 rounded-xl bg-red-500/10 w-fit mb-4">
      <AlertTriangle size={24} className="text-red-400" />
    </div>
    <h3 className="text-base font-semibold text-white mb-1">Disconnect data source?</h3>
    <p className="text-sm text-gray-400 mb-6">
      This will revert the dashboard to demo data. You can reconnect at any time.
    </p>
    <div className="flex gap-3 justify-end">
      <button className="px-4 py-2 bg-[#0a0e1a] border border-[#2a3654] text-gray-300 rounded-lg text-sm hover:border-gray-500">
        Cancel
      </button>
      <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
        Disconnect
      </button>
    </div>
  </div>
</div>
```

- Narrower than standard modal: `max-w-sm` (384px).
- Icon is tinted to match the action severity (red for destructive).
- Destructive button is always rightmost. Cancel is secondary style.
- Heading is a question. Body explains consequences.

---

### 2.18 Charts (Recharts)

#### Shared Chart Config

```tsx
// Grid
<CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />

// Axes
<XAxis
  tick={{ fill: '#94a3b8', fontSize: 12 }}
  axisLine={{ stroke: '#2a3654' }}
/>
<YAxis
  tick={{ fill: '#94a3b8', fontSize: 12 }}
  axisLine={{ stroke: '#2a3654' }}
  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
/>

// Tooltip
<Tooltip
  contentStyle={{
    background: '#1a2235',
    border: '1px solid #2a3654',
    borderRadius: 8,
  }}
  labelStyle={{ color: '#f1f5f9' }}
/>

// Legend
<Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
```

#### Chart Heights

| Context        | Height  |
| -------------- | ------- |
| Main chart     | `320px` |
| Secondary      | `300px` |
| Distribution   | `240px` |

#### Chart Colors

Use accent tokens. Default series order:
`#3b82f6` → `#10b981` → `#f59e0b` → `#ef4444` → `#8b5cf6` → `#06b6d4`

Budget/baseline lines: `#64748b` with `strokeDasharray="5 5"`.

---

## 3. Responsive Behavior

### 3.1 Breakpoints

The dashboard uses Tailwind's default breakpoints:

| Breakpoint | Min Width | Prefix |
| ---------- | --------- | ------ |
| Mobile     | 0px       | (none) |
| Small      | 640px     | `sm:`  |
| Medium     | 768px     | `md:`  |
| Large      | 1024px    | `lg:`  |
| XL         | 1280px    | `xl:`  |

### 3.2 Layout Shifts by Component

#### Navigation Header

| Viewport    | Behavior                                        |
| ----------- | ----------------------------------------------- |
| Desktop     | Logo + text labels + nav labels + status text   |
| Tablet      | Logo + text labels + nav labels (scroll) + status icon only |
| Mobile      | Logo + icon-only nav (horizontal scroll), status hidden label (`hidden md:inline`) |

Nav item labels use `hidden sm:inline` — below 640px only icons show.
Connection status text uses `hidden md:inline`.

#### KPI Cards Row

| Viewport | Grid                          |
| -------- | ----------------------------- |
| Desktop  | 6 columns (`lg:grid-cols-6`)  |
| Tablet   | 3 columns (`md:grid-cols-3`)  |
| Mobile   | 2 columns (`grid-cols-2`)     |

#### Content Grids

| Pattern             | Desktop              | Tablet               | Mobile               |
| ------------------- | -------------------- | -------------------- | -------------------- |
| Two-column          | `lg:grid-cols-2`     | `grid-cols-1`        | `grid-cols-1`        |
| Three-column        | `md:grid-cols-3`     | `md:grid-cols-3`     | `grid-cols-1`        |
| 2/3 + 1/3 split     | `lg:grid-cols-3`     | `grid-cols-1`        | `grid-cols-1`        |
| 1/4 + 3/4 (scenario)| `lg:grid-cols-4`     | `grid-cols-1`        | `grid-cols-1`        |
| Summary counters     | `md:grid-cols-4`     | `md:grid-cols-4`     | `grid-cols-2`        |

#### Tables

- Wrapped in `overflow-x-auto` to allow horizontal scrolling on small screens.
- No column hiding — all columns remain visible and scroll.

#### Modals

- `max-w-xl` caps width at 576px.
- `w-full` stretches to viewport on mobile.
- `max-h-[90vh] overflow-y-auto` prevents overflow.

#### Charts

- `<ResponsiveContainer width="100%" height={320}>` ensures charts fill their
  card and resize fluidly.
- Tick font sizes stay at 11–12px; no further reduction on mobile.

### 3.3 Content Width

All page content is capped at `max-w-[1920px]` with `mx-auto` centering and
`px-6` horizontal padding. This ensures the dashboard scales gracefully on
ultrawide monitors while maintaining readable line lengths.

---

## 4. Accessibility

### 4.1 Focus Rings

Inputs use:

```
focus:outline-none focus:border-blue-500
```

This replaces the browser default outline with a visible blue border. For
interactive elements that are not inputs (buttons, nav items), rely on the
default browser focus ring or add:

```
focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
focus-visible:ring-offset-[#0a0e1a]
```

Use `focus-visible` (not `focus`) to avoid showing rings on mouse clicks.

### 4.2 Color Contrast

| Foreground         | Background     | Contrast Ratio | Pass |
| ------------------ | -------------- | -------------- | ---- |
| `#f1f5f9` (primary)| `#1a2235` (card)| ~12.5:1       | AAA  |
| `#94a3b8` (secondary)| `#1a2235`    | ~5.5:1         | AA   |
| `#64748b` (muted)  | `#1a2235`      | ~3.3:1         | AA Large |
| `#3b82f6` (blue)   | `#0a0e1a`      | ~4.8:1         | AA   |
| `#10b981` (green)  | `#0a0e1a`      | ~5.7:1         | AA   |
| `#ef4444` (red)    | `#0a0e1a`      | ~4.3:1         | AA   |

**Rules:**
- Never rely on color alone to convey meaning. Variance badges pair color with
  directional icons (`TrendingUp`, `TrendingDown`, `Minus`).
- Severity badges include text labels ("critical", "high") alongside color.

### 4.3 Keyboard Navigation

- **Tab order** follows DOM order: header nav → page content → footer.
- Nav items are `<button>` elements — natively keyboard accessible.
- Modals should trap focus when open (not yet implemented — add `aria-modal`
  and focus-trap logic).
- Interactive cards and table rows should be reachable via Tab. Add
  `tabIndex={0}` and `onKeyDown` handlers where click interactions exist.

### 4.4 Screen Reader Considerations

- **Nav items** have `title` attributes for tooltip descriptions.
- **Status indicators**: The connection status icon has a `title` attribute
  ("Google Sheets Connected" / "Demo Data"). Convert to `aria-label` for
  better screen reader support.
- **Charts**: Recharts does not natively provide screen reader descriptions. Add
  a visually-hidden summary (`sr-only` class) above each chart describing the
  data trend in plain text.
- **Icon-only buttons** (Settings gear, close X) must have `aria-label`:

```tsx
<button aria-label="Close dialog" onClick={onClose}>
  <X size={20} />
</button>
```

### 4.5 Motion & Reduced Motion

- Transitions use `transition-colors` and `transition-all` (typically
  150–200ms).
- The `animate-spin` on loaders runs continuously.
- Respect user preference with:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 4.6 Semantic HTML Checklist

| Element          | Current       | Recommendation                  |
| ---------------- | ------------- | ------------------------------- |
| Header           | `<header>`    | Correct                         |
| Navigation       | `<nav>`       | Correct                         |
| Main content     | `<main>`      | Correct                         |
| Footer           | `<footer>`    | Correct                         |
| Card headings    | `<h3>`        | Correct                         |
| Modal heading    | `<h2>`        | Correct                         |
| Tables           | `<table>` / `<th>` | Correct; add `scope="col"` to `<th>` |
| Page sections    | `<div>`       | Consider `<section>` with `aria-labelledby` |

---

## 5. Interaction States Matrix

Every interactive element must define all applicable states. This matrix
ensures nothing is missed.

### 5.1 Buttons

| State    | Primary                          | Secondary                        | Destructive                      | Icon-only                        |
| -------- | -------------------------------- | -------------------------------- | -------------------------------- | -------------------------------- |
| Default  | `bg-blue-600 text-white`         | `bg-[#1a2235] border-[#2a3654] text-gray-300` | `bg-red-600 text-white`          | `text-gray-500`                  |
| Hover    | `bg-blue-700`                    | `border-gray-500`                | `bg-red-700`                     | `text-gray-300 bg-[#1a2235]`     |
| Focus    | `ring-2 ring-blue-500 ring-offset-2 ring-offset-[#0a0e1a]` | same ring | same ring, red-500               | same ring                        |
| Active   | `bg-blue-800`                    | `bg-[#151d30]`                   | `bg-red-800`                     | `bg-[#151d30]`                   |
| Disabled | `opacity-50 cursor-not-allowed`  | `opacity-50 cursor-not-allowed`  | `opacity-50 cursor-not-allowed`  | `opacity-50 cursor-not-allowed`  |
| Loading  | `opacity-80` + spinner + label swap | same                          | same                             | spinner replaces icon            |

### 5.2 Form Inputs

| State       | Style                                                       |
| ----------- | ----------------------------------------------------------- |
| Default     | `bg-[#0a0e1a] border-[#2a3654] text-white placeholder-gray-500` |
| Hover       | `border-gray-500`                                           |
| Focus       | `border-blue-500 ring-1 ring-blue-500/30`                   |
| Filled      | Same as default, value in `text-white`                      |
| Disabled    | `opacity-50 cursor-not-allowed bg-[#0a0e1a]/50`            |
| Error       | `border-red-500 ring-1 ring-red-500/30`                     |
| Error + msg | Input border red + `text-xs text-red-400 mt-1` message below |

### 5.3 Nav Items

| State    | Style                                            |
| -------- | ------------------------------------------------ |
| Default  | `text-gray-400`                                  |
| Hover    | `text-gray-200 bg-[#1a2235]`                     |
| Active   | `bg-blue-500/15 text-blue-400`                   |
| Focus    | `ring-2 ring-blue-500 ring-offset-1 ring-offset-[#111827]` |

### 5.4 Cards

| State    | Style                                            |
| -------- | ------------------------------------------------ |
| Default  | `bg-[#1a2235] border-[#2a3654]`                  |
| Hover    | `border-blue-500/30` (KPI cards only)            |
| Selected | `border-blue-500 bg-blue-500/5` (when selectable)|

### 5.5 Table Rows

| State    | Style                                            |
| -------- | ------------------------------------------------ |
| Default  | `border-b border-[#2a3654]/30`                   |
| Hover    | `bg-[#1f2a42]`                                   |
| Selected | `bg-blue-500/10 border-blue-500/20`              |
| Striped  | Alternate `bg-[#111827]/20` (optional)           |

### 5.6 Links

| State    | Style                                            |
| -------- | ------------------------------------------------ |
| Default  | `text-blue-400 underline-offset-2`               |
| Hover    | `text-blue-300 underline`                        |
| Visited  | `text-purple-400`                                |
| Focus    | `ring-2 ring-blue-500 rounded-sm`                |

### 5.7 Toggle / Mode Selectors

| State      | Style                                          |
| ---------- | ---------------------------------------------- |
| Unselected | `border-[#2a3654] bg-[#0a0e1a] text-gray-400` |
| Hover      | `border-gray-500`                              |
| Selected   | `border-{color}-500/50 bg-{color}-500/10 text-{color}-400` |
| Disabled   | `opacity-50 cursor-not-allowed`                |

---

## 6. Design Philosophy & Tone

### 6.1 Who This Is For

The Neovation FP&A Dashboard is built for **freelancers, small business
owners, and solo finance operators** who need professional-grade financial
visibility without enterprise complexity. Every design decision should
reinforce:

- **Trust**: Freelancers are managing their livelihood. The UI must feel
  reliable, precise, and authoritative — like a tool a CFO would use, not a
  toy.
- **Clarity over cleverness**: Financial data is stressful. Never sacrifice
  readability for aesthetic. Every number should be unambiguous.
- **Calm confidence**: The dark palette with controlled accent colors creates a
  "mission control" feel. It says: *your finances are under control*.

### 6.2 Visual Principles

1. **Data density, not data overload** — Show the numbers that matter at a
   glance. Use progressive disclosure (summary → detail) rather than dumping
   everything on screen.
2. **Consistent visual hierarchy** — KPI values are the loudest (24px bold
   white). Everything else recedes. The eye should hit the key number first,
   then the label, then the trend.
3. **Restrained color** — Color is a signal, not decoration. Blue = action,
   green = good, red = bad, amber = watch out. If it's colored, it means
   something.
4. **Professional minimalism** — No gratuitous shadows, no rounded-everything,
   no playful illustrations. Clean lines, tight spacing, precise typography.
   This is a financial tool.
5. **Dark-first, always** — The dark theme reduces eye strain during long
   analysis sessions and makes colored data points pop. There is no light mode
   — don't build one unless explicitly requested.

### 6.3 What "Trustworthy" Looks Like

| Do                                         | Don't                                   |
| ------------------------------------------ | --------------------------------------- |
| Right-align all currency values            | Left-align numbers in columns           |
| Show exact values with hover/tooltip       | Round aggressively without access to detail |
| Use consistent decimal places per context  | Mix `$1.2M` and `$1,234,567` in the same view |
| Show "last updated" timestamps             | Leave users guessing if data is stale   |
| Provide a clear "demo data" vs "live" indicator | Silently show fake numbers         |
| Use subtle animations (150ms transitions)  | Use bouncy/springy animations           |
| Indicate loading states for every async op | Show stale data without a loading indicator |

---

## 7. Data Presentation & Number Formatting

### 7.1 Currency Formatting

| Context              | Format                 | Example         | Utility             |
| -------------------- | ---------------------- | --------------- | ------------------- |
| KPI headline         | Compact with suffix    | `$1.2M`, `$845K`| `formatCurrency(v, true)` |
| Table cell           | Full with commas       | `$1,234,567`    | `formatCurrency(v)` |
| Chart axis           | Compact K              | `$200K`         | Custom tickFormatter |
| Chart tooltip        | Full with commas       | `$1,234,567`    | `formatCurrency(v)` |
| Inline delta         | Signed compact         | `+$45K`, `-$12K`| Custom              |

Rules:
- Always prefix with `$`. No currency code (`USD`) unless multi-currency.
- Compact: `>=1M` shows `$X.XM`, `>=1K` shows `$XXXK`.
- Full: `Intl.NumberFormat('en-US')` with no decimals.
- **Never show cents** for values over $100.

### 7.2 Percentage Formatting

| Context           | Format             | Example          |
| ----------------- | ------------------ | ---------------- |
| Variance badge    | Signed, 1 decimal  | `+4.2%`, `-1.8%` |
| Margin metrics    | Unsigned, 1 decimal| `61.4%`          |
| Chart tooltip     | 1 decimal          | `23.5%`          |
| Delta vs baseline | Signed + "pp" or "%" | `+2.3pp vs baseline` |

Rules:
- Always include the sign (`+`/`-`) for variance values.
- Use `pp` (percentage points) when comparing two percentages.

### 7.3 Date & Time

| Context         | Format                     | Example              |
| --------------- | -------------------------- | -------------------- |
| Month labels    | 3-letter abbreviation      | `Jan`, `Feb`, `Mar`  |
| Last refreshed  | Browser locale string      | `2/27/2026, 3:45 PM` |
| Week ranges     | Short date range           | `Jan 6 – Jan 12`    |

### 7.4 Positive / Negative Visual Language

| Meaning                | Text Color        | Background           | Icon              |
| ---------------------- | ----------------- | -------------------- | ----------------- |
| Good / Favorable       | `text-emerald-400`| `bg-emerald-500/10`  | `TrendingUp`      |
| Bad / Unfavorable      | `text-red-400`    | `bg-red-500/10`      | `TrendingDown`    |
| Neutral / No Change    | `text-gray-400`   | `bg-gray-500/10`     | `Minus`           |
| Inverted favorable*    | `text-emerald-400`| `bg-emerald-500/10`  | `TrendingDown`    |

*For metrics where down is good (expenses, COGS), the icon may point down but
the color stays green. The `inverted` prop on `VarianceBadge` handles this.*

---

## 8. Animation & Transitions

### 8.1 Transition Defaults

| Property          | Duration | Easing   | Tailwind Class        |
| ----------------- | -------- | -------- | --------------------- |
| Color changes     | 150ms    | ease-out | `transition-colors`   |
| All properties    | 150ms    | ease-out | `transition-all`      |
| Modal entrance    | 300ms    | ease-out | `transition-transform duration-300` |
| Slide-over        | 300ms    | ease-out | `transition-transform duration-300` |

### 8.2 Animation Patterns

| Pattern              | Usage              | Implementation               |
| -------------------- | ------------------ | ---------------------------- |
| Spin                 | Loading spinners   | `animate-spin`               |
| Pulse                | Skeleton loaders   | `animate-pulse`              |
| Fade in              | Toast appearance   | `opacity-0 → opacity-100` via CSS transition |
| Slide up             | Toast entrance     | `translateY(8px) → 0`       |

### 8.3 Rules

- **Never animate numbers directly** (no counting-up effects). Show the final
  value immediately. Financial data must feel instant and authoritative.
- **Charts may animate on initial load** (Recharts handles this natively) but
  should not re-animate on re-render.
- **Hover transitions should be <=150ms.** Anything slower feels laggy.
- **Respect `prefers-reduced-motion`** — disable all animations and
  transitions for users who request it.

---

## 9. Copy & Microcopy Guidelines

### 9.1 Tone

- **Direct and factual.** "Revenue is 4.2% above budget" not "Great news!
  Revenue exceeded expectations!"
- **No jargon overload.** Use plain terms where possible. "Operating expenses"
  not "OpEx" in full descriptions (abbreviations OK in tight spaces like nav
  labels).
- **Neutral on bad news.** "Net margin declined 2.1pp" not "Warning: margin is
  tanking." Let the red color and icons convey urgency.

### 9.2 Common UI Labels

| Context                    | Preferred Label        | Avoid                  |
| -------------------------- | ---------------------- | ---------------------- |
| Primary action             | "Connect", "Export"    | "Submit", "Go"         |
| Cancel / dismiss           | "Cancel", "Close"      | "Nevermind", "Back"    |
| Fallback data              | "Use Demo Data"        | "Skip", "Continue"     |
| Loading                    | "Testing...", "Loading..."| "Please wait..."    |
| Empty state heading        | "No data yet"          | "Nothing here!"        |
| Error heading              | "Something went wrong" | "Error!", "Oops!"      |
| Retry action               | "Retry", "Try again"   | "Reload", "Refresh"    |
| Success confirmation       | "Connected successfully"| "Success! You did it!" |

### 9.3 Number Context

Always pair a number with enough context to be meaningful:
- Bad: `$1.2M`
- Good: `$1.2M Revenue (YTD)`
- Bad: `+4.2%`
- Good: `+4.2% vs Budget`

---

## 10. Z-Index Scale

Layering is managed with explicit z-index values to prevent conflicts:

| Layer              | z-index    | Usage                                   |
| ------------------ | ---------- | --------------------------------------- |
| Page content       | `auto` (0) | Cards, tables, charts                   |
| Sticky columns     | `10`       | Sticky `<th>` / `<td>` in scrollable tables |
| Header             | `50`       | Fixed top navigation bar                |
| Dropdown menus     | `60`       | Select menus, filter popovers           |
| Modal overlay      | `100`      | `bg-black/60 backdrop-blur-sm`          |
| Modal panel        | `100`      | Same stacking context as overlay        |
| Floating toasts    | `200`      | Toast notification stack                |

Rules:
- Never use arbitrary z-index values. Use only the values above.
- Modals at `z-[100]` sit above the header at `z-50`.
- Toasts at `z-[200]` sit above everything including modals.

---

## 11. Touch Targets & Mobile Ergonomics

### 11.1 Minimum Touch Target Sizes

| Element                | Minimum Size | Current Implementation         |
| ---------------------- | ------------ | ------------------------------ |
| Buttons (primary/sec.) | 44px height  | `py-2` (32px) — **needs 40px+** |
| Nav items              | 44x44px      | `px-2.5 py-1.5` (30px) — compensated by gap |
| Icon buttons           | 44x44px      | `p-1.5` (30px) — **increase to `p-2.5`** on mobile |
| Table rows (clickable) | 44px height  | `py-2.5` (40px) — acceptable  |
| Checkbox/radio         | 44x44px      | 16x16px visible + 44px tap area via padding |

### 11.2 Recommendations for Mobile

- Wrap icon buttons in a `min-w-[44px] min-h-[44px]` container on touch
  devices.
- On mobile (`< sm`), increase nav item padding: `px-3 py-2.5`.
- Ensure all `<button>` elements have at least 40px effective height.
- Chart data point dots should be at least 6px radius (12px diameter) for
  tappability — the Cash Flow Tracker already does this.

---

## 12. Scrollbar Styling

Custom scrollbar styling is defined globally in `src/index.css`:

```css
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: var(--neo-bg-secondary);   /* #111827 */
}
::-webkit-scrollbar-thumb {
  background: var(--neo-border);          /* #2a3654 */
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #3a4a6a;
}
```

- Thin 6px scrollbars for a minimal look.
- Track matches the secondary background.
- Thumb matches border color and lightens on hover.
- **Note**: WebKit-only. Firefox users see default scrollbars. Consider adding
  `scrollbar-width: thin; scrollbar-color: #2a3654 #111827;` for Firefox
  support.

---

## 13. Print & Export Considerations

Since this is a financial dashboard, users will want to print or export views.

### 13.1 Print Stylesheet (Future)

When implementing `@media print`:

```css
@media print {
  /* Hide chrome */
  header, footer, nav, button { display: none !important; }

  /* Reset dark theme for paper */
  body { background: white !important; color: #111 !important; }
  .bg-\\[\\#1a2235\\] { background: white !important; border: 1px solid #e5e7eb !important; }

  /* Ensure tables don't break across pages */
  table { page-break-inside: avoid; }
  tr { page-break-inside: avoid; }

  /* Force black text for readability */
  * { color: #111 !important; }
  .text-emerald-400 { color: #059669 !important; }
  .text-red-400 { color: #dc2626 !important; }
}
```

### 13.2 Export Button Pattern

Position in the page header, right side:

```tsx
<button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
  <Download size={14} /> Export
</button>
```

Export should produce a PDF or CSV depending on context. Financial tables
export as CSV; full page views export as PDF.

---

## 14. Page Composition Template

When building a new dashboard page, follow this structure:

```tsx
export function NewDashboardPage() {
  return (
    <div className="space-y-6">
      {/* 1. Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Page Title</h2>
          <p className="text-sm text-gray-500">Context or date range</p>
        </div>
        <div className="flex gap-2">{/* Actions / badges */}</div>
      </div>

      {/* 2. KPI Summary Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* KPI cards — 3-5 cards max */}
      </div>

      {/* 3. Primary Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="..." subtitle="...">
          {/* Chart or primary content */}
        </Card>
        <Card title="..." subtitle="...">
          {/* Chart or primary content */}
        </Card>
      </div>

      {/* 4. Detail Table (optional) */}
      <Card title="..." subtitle="..." noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">{/* ... */}</table>
        </div>
      </Card>

      {/* 5. Secondary Insights (optional) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Smaller insight cards */}
      </div>
    </div>
  );
}
```

**Flow**: Summary (top) → Visualization (middle) → Detail (bottom).
This follows the information scent pattern: headline numbers catch the eye,
charts explain the story, tables provide the evidence.

---

## Appendix: Icon Library

All icons come from **[Lucide React](https://lucide.dev)** (`lucide-react`).

Standard icon sizes:
- **Navigation**: 16px
- **In-button**: 14px
- **Card icon badges**: 20px
- **Severity icons**: 18px
- **Category icons**: 14px
- **Status/close**: 13–20px

Always use the `size` prop rather than CSS sizing.

---

## Appendix: File Reference

| Path | Purpose |
| ---- | ------- |
| `src/index.css` | CSS custom properties, global resets, scrollbar styles |
| `index.html` | Font import (Inter), dark class, viewport meta |
| `src/components/shared/Card.tsx` | Reusable card component |
| `src/components/shared/KPICard.tsx` | KPI stat card |
| `src/components/shared/VarianceBadge.tsx` | Variance pill/badge |
| `src/components/shared/SheetsConfigModal.tsx` | Modal pattern reference |
| `src/components/layout/DashboardLayout.tsx` | Header, nav, footer layout |
| `src/utils/formatters.ts` | Color utility functions (severity, variance, priority) |
