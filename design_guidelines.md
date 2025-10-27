# Vietravel Dashboard Design Guidelines

## Design Approach

**Selected Framework**: Material Design with Ant Design Pro dashboard patterns
**Rationale**: Enterprise data visualization application requiring professional consistency, clarity, and data-dense layouts. Material Design provides robust component patterns while Ant Design Pro offers proven dashboard-specific patterns for business intelligence tools.

---

## Core Brand Integration

**Vietravel Brand Colors**:
- Primary Gold: `#FCCC0C` - used for key metrics, primary actions, active states
- Navy Blue: `#1E3A8A` - used for headers, navigation, data labels
- Supporting palette derived from brand colors for data visualization

**Color Application Strategy**:
- Navigation/Headers: Navy blue backgrounds with white/gold accents
- KPI Cards: White backgrounds with gold accent borders for positive metrics
- Charts: Use graduated color scales based on gold-to-navy spectrum
- Data Tables: Alternating row backgrounds with subtle gray (#F9FAFB)
- Alert/Warning states: Amber variations for consistency with gold brand

---

## Typography System

**Font Stack**: 
- Primary: 'Inter', system-ui, -apple-system, sans-serif
- Vietnamese support: Ensure proper diacritics rendering
- Monospace for data: 'Roboto Mono' for tables and numeric values

**Hierarchy**:
- Dashboard Titles: 28px, bold, navy blue
- Section Headers: 20px, semibold, navy blue  
- Card Titles: 16px, semibold, gray-800
- Metric Values: 32px, bold, for KPI cards
- Body Text: 14px, regular, gray-700
- Table Data: 13px, regular, monospace for numbers
- Labels/Captions: 12px, medium, gray-600

---

## Layout & Spacing System

**Grid Foundation**: 12-column grid with 24px gutters

**Tailwind Spacing Primitives**: Consistently use units of 2, 4, 6, 8, 12, 16, 24
- Component padding: `p-6` for cards, `p-4` for compact elements
- Section spacing: `mb-8` between dashboard sections, `mb-6` between card groups
- Table cells: `px-4 py-3` for data density
- Form inputs: `p-3` for comfortable touch targets

**Dashboard Layout Structure**:
```
[Sticky Top Navigation - Role Selector + Date Filters - h-16]
[Sidebar Navigation - Dashboard Modules - w-64 fixed]
[Main Content Area - Responsive Grid of Cards/Charts]
```

**Responsive Breakpoints**:
- Mobile (< 768px): Single column, stacked cards, collapsible sidebar
- Tablet (768px - 1024px): 2-column grid for metrics
- Desktop (> 1024px): 3-4 column grid, expanded sidebar

---

## Component Library

### Navigation Components

**Top Bar**: 
- Fixed position, navy blue background, h-16
- Left: Vietravel logo (gold kite symbol)
- Center: Current dashboard title
- Right: Role selector dropdown + date range picker + user avatar
- Shadow: `shadow-md` for depth

**Sidebar Navigation**:
- Fixed left, w-64, navy blue background with 90% opacity
- Dashboard sections with icons (using Heroicons)
- Active state: gold left border (4px) + lighter background
- Hover state: subtle gold background tint
- Collapsible on mobile with hamburger menu

### KPI Card Components

**Standard KPI Card**:
- White background, rounded-lg (8px), shadow-sm
- Border-l-4 in gold for primary metrics
- Padding: p-6
- Layout: Icon (top-left) + Label (gray-600, 12px) + Value (32px bold) + Change indicator (% with up/down arrow)
- Optional sparkline chart showing 7-day trend

**Gauge Chart Card**:
- Circular progress indicator for percentage metrics
- Gold fill for progress, light gray background
- Center: Large metric value + unit label
- Target line indicator at goal percentage

### Data Visualization Components

**Chart Standards**:
- Use Recharts or Chart.js for consistency
- Color palette: Gold (#FCCC0C), Navy (#1E3A8A), gradients for multi-series
- Grid lines: subtle gray (#E5E7EB)
- Tooltips: white background, shadow-lg, rounded borders
- Legends: horizontal below chart, 12px text

**Table Component**:
- Sticky header row with navy background
- Alternating row colors: white and gray-50
- Hover state: gold-50 background
- Sortable columns with arrow indicators
- Pagination controls at bottom
- Row actions: icon buttons (edit, view, delete) appear on hover

### Admin Input Forms

**Form Layout**:
- Two-column grid on desktop, single column on mobile
- Form sections with dividers (border-t, gray-200)
- Input labels: 14px medium, gray-700, mb-2

**Input Fields**:
- Height: h-11 for text inputs
- Border: 1px gray-300, focus state gold border
- Rounded: rounded-md
- Padding: px-4
- Validation states: green border (success), red border (error)

**Action Buttons**:
- Primary (Submit): gold background, white text, px-6 py-3, rounded-md
- Secondary (Cancel): white background, gray border, gray-700 text
- Hover: slight darkness shift, no color change

### Data Entry Tables

**Inline Editing Pattern**:
- Click cell to edit (becomes input field)
- Save/Cancel buttons appear on row
- Validation feedback inline with red text for errors
- Optimistic updates with loading spinner

---

## Dashboard-Specific Patterns

### Multi-Metric Overview Pages
- Grid: 4 KPI cards per row on desktop, responsive stacking
- Spacing: gap-6 between cards
- Section grouping: Use subtle gray backgrounds (bg-gray-50) for related metric groups
- Dividers: 2px gold horizontal lines between major sections

### Map Visualizations
- Use Leaflet or Mapbox GL
- Markers color-coded by performance: gold (high), blue (medium), gray (low)
- Click marker to show detail popover with metrics
- Legend positioned bottom-right with transparent background

### Comparison Tables
- Highlight top performer row with subtle gold background
- Show variance with color-coded arrows (green up, red down)
- Freeze first column (branch/region name) on horizontal scroll

---

## Role-Based UI Adaptations

**Role Selector**: Prominent dropdown in top bar
- Shows current role with icon
- Switching role refreshes dashboard permissions
- Visual indicator (gold badge) on items user can edit in current role

**Permission States**:
- Editable fields: Show pencil icon on hover
- Read-only fields: Grayed out with lock icon
- Hidden sections: Completely removed from view (not just disabled)

---

## Responsive Mobile Strategy

**Mobile Navigation**: 
- Bottom tab bar for primary dashboard sections
- Hamburger menu for secondary functions
- Full-screen modal for filters

**Mobile Cards**: 
- Full-width cards with vertical stacking
- Reduce padding to p-4 for space efficiency
- Charts: Simplified versions, larger touch targets for interaction
- Tables: Horizontal scroll with sticky first column OR card-based list view for better mobile UX

---

## Performance & Data Loading

**Loading States**:
- Skeleton screens for initial load (gray animated pulse)
- Shimmer effect on KPI cards while data loads
- Spinner overlay for user-triggered refreshes

**Empty States**:
- Centered icon + message for no data scenarios
- Gold CTA button to "Add First Entry" for admin-input sections

---

## Icons & Illustrations

**Icon Library**: Heroicons (outline for navigation, solid for inline actions)
- Consistent 20px or 24px sizing
- Navy blue or gray-600 color by default
- Gold color for active/selected states

**Dashboard Icons**: Business-specific icons for each module (chart, briefcase, users, calendar, map-pin)