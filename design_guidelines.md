# Design Guidelines: UK Car Index Website

## Design Approach

**Selected Approach:** Design System (Material Design 3 / Modern Data-Focused)

**Justification:** This car research platform is utility-focused with information-dense content requiring efficient browsing, filtering, and comparison. The emphasis on specifications, ratings, and data accuracy demands clarity over visual flair. Users need to quickly scan, compare, and make informed decisions—prioritizing usability and consistent patterns over aesthetic experimentation.

**Key Design Principles:**
- **Data Clarity First:** Information hierarchy ensures specs, ratings, and pricing are immediately scannable
- **Efficient Comparison:** Visual consistency allows quick side-by-side evaluation
- **Trust & Credibility:** Clean, professional aesthetic builds confidence in data accuracy
- **Responsive Density:** Adapt information density appropriately across devices

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 214 84% 56% (Professional blue, trustworthy automotive feel)
- Primary Hover: 214 84% 46%
- Surface: 0 0% 100% (Pure white)
- Surface Secondary: 220 13% 96% (Light gray cards/sections)
- Border: 220 13% 91%
- Text Primary: 222 47% 11%
- Text Secondary: 215 14% 34%
- Success (Good Value): 142 71% 45%
- Warning (Fair Value): 38 92% 50%
- Error (Overpriced): 0 72% 51%

**Dark Mode:**
- Primary: 214 84% 56%
- Primary Hover: 214 84% 66%
- Surface: 222 47% 11%
- Surface Secondary: 217 33% 17%
- Border: 217 33% 24%
- Text Primary: 210 20% 98%
- Text Secondary: 215 16% 65%
- Success: 142 71% 55%
- Warning: 38 92% 60%
- Error: 0 72% 61%

### B. Typography

**Font Families:**
- Primary: 'Inter' (via Google Fonts) - clean, highly legible for data
- Monospace: 'JetBrains Mono' - for technical specs (engine codes, etc.)

**Scale & Usage:**
- Headings: font-bold text-2xl to text-4xl (page titles, car names)
- Subheadings: font-semibold text-lg to text-xl (section headers, spec categories)
- Body: font-normal text-base (descriptions, general content)
- Data Labels: font-medium text-sm (spec labels, metadata)
- Small Text: font-normal text-xs (disclaimers, fine print)
- Mono Specs: font-mono text-sm (technical specifications)

### C. Layout System

**Spacing Units:** Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-4 to p-6
- Section spacing: py-8 to py-16
- Card gaps: gap-4 to gap-6
- Form inputs: p-3 to p-4

**Grid Structure:**
- Container: max-w-7xl mx-auto px-4
- Car Grid: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Comparison: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4
- Detail Layout: Two-column on desktop (specs + images), stacked on mobile

### D. Component Library

**Navigation:**
- Fixed header with search bar (prominent, always accessible)
- Autocomplete dropdown with manufacturer/model suggestions
- Filter sidebar (collapsible on mobile, persistent on desktop)
- Breadcrumb navigation on detail pages

**Car Cards:**
- Image (16:9 aspect ratio, object-fit cover)
- Badge overlay (value tag: Good Value/Overpriced/Bargain with appropriate color)
- Car name (font-bold text-lg)
- Key specs grid (2x2: Power, MPG, Year, Price)
- Overall rating (star display + numerical score)
- Quick action button (View Details, Compare)

**Search & Filters:**
- Prominent search input with icon (Heroicons magnifying glass)
- Filter chips for active selections (dismissible)
- Range sliders for price, horsepower, year
- Multi-select dropdowns for manufacturer, fuel type, drivetrain
- Sort dropdown (Price, Rating, Year, Power)

**Comparison Tool:**
- Sticky header with car thumbnails
- Spec rows with alternating background (zebra striping)
- Highlight differences (bold or colored text for varying specs)
- Side-scroll on mobile, full view on desktop
- Remove car button (X icon on each column)

**Data Display:**
- Spec tables: Bordered, clear row separation
- Rating visualization: Star icons + numerical (8.5/10)
- Price comparison: Bar chart or simple list with site logos
- Value indicator: Pill badge with icon (checkmark/warning/alert)

**Admin Panel:**
- Form-based CRUD interface (clean inputs, validation states)
- Data table with inline edit/delete actions
- Modal overlays for add/edit operations
- Success/error toast notifications
- Batch actions for managing multiple entries

**Forms & Inputs:**
- Consistent height: h-12 for text inputs, h-10 for select dropdowns
- Clear focus states: ring-2 ring-primary
- Disabled states: opacity-50 cursor-not-allowed
- Error states: border-error with error message text-error text-sm
- Labels: font-medium text-sm mb-2

### E. Animations

**Minimal Motion Philosophy:**
- Card hover: subtle scale (scale-[1.02]) and shadow elevation
- Button interactions: standard Tailwind transitions (transition-colors)
- Dropdown/Modal: Simple fade-in (no complex animations)
- Filter updates: Instant (no loading spinners unless necessary)
- **No page transitions, scroll-triggered effects, or decorative animations**

## Images Strategy

**Hero Section:** No traditional hero - start with functional search bar and featured cars grid

**Car Images:**
- **Primary:** High-quality car profile shots (3/4 front angle, clean background)
- **Detail Page:** Multiple angles in gallery (front, rear, interior, engine bay)
- **Aspect Ratio:** 16:9 for cards, flexible for detail gallery
- **Fallback:** Manufacturer logo or placeholder with car silhouette
- **Optimization:** Lazy load, WebP format, responsive srcset

**Placement:**
- Car card: Single hero image (top of card)
- Detail page: Image gallery (left column desktop, top mobile)
- Comparison: Small thumbnails (sticky header)
- Admin: Small preview thumbnails (form uploads)

**No decorative imagery** - every image serves functional purpose (identifying cars, showcasing condition)