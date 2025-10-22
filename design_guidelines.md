# Design Guidelines: Cells & Evolution Educational Website

## Design Approach
**Selected Approach:** Educational Design System inspired by Khan Academy and Wikipedia's clarity with subtle visual enhancements from scientific illustration traditions.

**Justification:** Educational content requires exceptional readability, clear information hierarchy, and visual support for complex biological concepts. The design prioritizes content accessibility while maintaining visual interest through scientific imagery and diagrams.

## Core Design Elements

### A. Color Palette

**Light Mode (Primary):**
- Background: 0 0% 98% (off-white for reduced eye strain)
- Primary: 142 76% 36% (scientific green, representing life/biology)
- Accent: 200 95% 45% (ocean blue for cellular diagrams)
- Text Primary: 0 0% 13% (near-black)
- Text Secondary: 0 0% 40% (gray for captions)
- Card Background: 0 0% 100% (pure white)
- Border: 0 0% 88% (subtle separation)

**Dark Mode:**
- Background: 222 47% 11% (deep blue-gray)
- Primary: 142 70% 45% (lighter green)
- Accent: 200 90% 55% (brighter blue)
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 70%
- Card Background: 217 33% 17%
- Border: 217 20% 25%

### B. Typography

**Font Stack:**
- Headings: 'Inter' (Google Fonts) - clean, modern, excellent readability
- Body Text: 'Source Sans Pro' (Google Fonts) - optimized for long-form reading
- Technical Terms: 'Roboto Mono' for Latin names and chemical formulas

**Hierarchy:**
- H1 (Page Titles): 2.5rem (40px), font-weight 700
- H2 (Section Headers): 2rem (32px), font-weight 600
- H3 (Subsections): 1.5rem (24px), font-weight 600
- Body: 1.125rem (18px), font-weight 400, line-height 1.7
- Captions: 0.875rem (14px), font-weight 400, italic
- Technical: 1rem, font-weight 500

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, and 24 consistently.
- Section padding: py-16 (desktop), py-12 (mobile)
- Card spacing: p-6
- Element gaps: gap-8 for major sections, gap-4 for related items
- Container: max-w-7xl with px-6 for content areas

**Grid System:**
- Single column for main content (max-w-4xl for optimal reading)
- Two-column for comparison tables and side-by-side diagrams
- Three-column grid for organelle cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

### D. Component Library

**Navigation:**
- Sticky sidebar (desktop): w-64, fixed positioning with smooth scroll-to-section
- Hamburger menu (mobile): Slide-in overlay with section links
- Active state: Primary color with left border indicator (border-l-4)

**Content Cards:**
- Organelle Cards: White background, subtle shadow (shadow-md), rounded corners (rounded-lg), p-6, hover:shadow-lg transition
- Comparison Table: Bordered cells with alternating row backgrounds, sticky headers
- Timeline Cards: Vertical line with circular markers for evolution timeline

**Image Containers:**
- Diagrams: Centered with max-w-2xl, rounded-lg, shadow-sm
- Molecule Structures: White background cards with padding
- Process Diagrams: Full-width with labeled steps

**Interactive Elements:**
- Buttons: Primary buttons with bg-primary, text-white, px-6 py-3, rounded-md
- Image zoom: Click to expand (lightbox effect with minimal JS)
- Accordion panels: For detailed organelle functions (chevron indicators)

**Data Display:**
- Comparison Table: Clean borders, header row with primary background
- Feature Lists: Checkmark icons (Heroicons) with descriptive text
- Definition Lists: Term in semibold, definition in regular weight with left padding

### E. Animations
**Minimal, Purpose-Driven Only:**
- Smooth scroll to sections (scroll-behavior: smooth)
- Fade-in on scroll for images (simple opacity transition)
- Hover state transitions (0.2s ease) for cards and buttons
- NO complex animations or distracting effects

## Images Strategy

**Hero Section:** No traditional hero image. Instead, use a clean typographic header with the project title "Cells & Evolution" and a subtle abstract DNA helix pattern background (CSS-generated or minimal SVG).

**Content Images (Essential):**
1. **Cell Diagrams:** Prokaryotic vs Eukaryotic comparison illustration, labeled organelle diagrams for each (mitochondria, nucleus, ER, etc.)
2. **Biomolecules:** Structural diagrams for glucose, protein alpha helix, lipid bilayer, DNA double helix
3. **Cell Division:** Stage-by-stage illustrations for mitosis (Prophase through Telophase) and meiosis
4. **Evolution:** Miller-Urey apparatus diagram, fossil illustrations, comparative anatomy (homologous structures), human evolution timeline with skull progression

**Image Treatment:**
- All images: rounded-lg, shadow-sm, with figcaption below in text-secondary
- Diagrams on white/light backgrounds for clarity
- Max-width constraints to prevent overwhelming text
- Alt text required for all images (accessibility)

**Image Placeholders:** Use descriptive comments like:
```
<!-- DIAGRAM: Prokaryotic cell with labeled parts (nucleoid, ribosomes, cell wall, plasma membrane) -->
<!-- ILLUSTRATION: Mitosis stages - Prophase, Metaphase, Anaphase, Telophase with descriptions -->
```

## Page-Specific Guidelines

**Home Page:**
- Project title with subtitle "A First-Year Biology Study Guide"
- Brief welcome paragraph (2-3 sentences)
- Navigation cards (4 large cards) linking to main sections with icons from Heroicons
- Clean layout with ample whitespace

**Section Pages:**
- Left sidebar navigation (sticky on desktop)
- Main content area with clear H2/H3 hierarchy
- Generous line spacing and margins for readability
- Image-text balance: alternate between text-heavy and diagram-heavy subsections

**Comparison Tables:**
- Prokaryotic vs Eukaryotic: Two-column with feature rows
- Clean borders, header with primary background color
- Mobile: Stack columns vertically

## Accessibility & Responsiveness

- Font sizes scale appropriately (min 16px base)
- High contrast ratios (WCAG AA minimum)
- Sidebar converts to hamburger menu below md breakpoint
- Tables become scrollable cards on mobile
- Touch-friendly targets (min 44px)
- Semantic HTML with proper heading hierarchy