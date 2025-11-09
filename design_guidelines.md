# Design Guidelines: Personal Tech Journal

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Notion and Dev.to for a clean, developer-focused aesthetic that prioritizes readability and distraction-free writing.

## Design Principles
- **Minimalism First**: Clean, spacious layouts that put content at the forefront
- **Developer-Centric**: Code-friendly interface with optimal reading typography
- **Distraction-Free**: Remove visual noise to focus on content creation and consumption

## Color System
The user has specified a dual-theme approach:

**Dark Mode**:
- Background: Slate/Gray (#1E293B)
- Text: Off-white (#F8FAFC)
- Accent: Indigo/Purple (#6366F1)

**Light Mode**:
- Background: White
- Text: Gray (#374151)
- Accent: Indigo/Purple (#6366F1)

Use the accent color for buttons, links, highlights, and interactive elements.

## Typography System
**Font Stack**: Use Inter or Source Sans Pro from Google Fonts for clean, modern readability

**Hierarchy**:
- Page Titles: text-3xl to text-4xl, font-bold
- Post Titles: text-2xl, font-semibold
- Subheadings: text-xl, font-medium
- Body Text: text-base, leading-relaxed for optimal reading
- Code Snippets: Use JetBrains Mono or Fira Code, text-sm
- Tags/Meta: text-sm, font-medium

## Layout System
**Spacing Units**: Use Tailwind units of 2, 4, 6, 8, 12, and 16 for consistent rhythm

**Container Strategy**:
- Main content: max-w-4xl mx-auto (optimal reading width)
- Editor view: max-w-6xl mx-auto (split-screen markdown editor)
- Full-width sections: Use sparingly, only for navigation

**Grid Patterns**:
- Post listing: Single column on mobile, 1-2 columns on desktop (grid-cols-1 lg:grid-cols-2)
- Tag clouds: Flex wrap with gap-2

## Component Library

### Navigation
- Top navigation bar with logo/title on left, user avatar and theme toggle on right
- Simple, sticky header (h-16) with backdrop blur effect
- GitHub avatar display when logged in
- Clean theme toggle icon (sun/moon)

### Post Cards (Home Page)
- Rounded corners (rounded-lg)
- Subtle border and shadow
- Post title (bold, larger)
- Excerpt preview (2-3 lines, text-gray-600/400)
- Tag pills (small, rounded-full badges with accent color)
- Date and read time metadata (text-sm, muted)
- Hover state: subtle lift with increased shadow

### Markdown Editor (New/Edit Post)
- Split-screen layout: Editor on left, preview on right
- Full-height viewport design
- Toolbar with basic formatting buttons (bold, italic, code, link)
- Live preview updates as you type
- Syntax highlighting in preview for code blocks
- Textarea with monospace font for raw markdown

### Single Post View
- Hero section with post title, author info, date, tags
- Generous padding around content (px-6 py-12)
- Rendered markdown with proper spacing between elements
- Code blocks with syntax highlighting and copy button
- Back button to return to home

### Search & Filter Interface
- Search bar with icon (prominent, top of page)
- Tag filter pills (clickable, toggle active state with accent background)
- Clear filters button
- Results count display

### Theme Toggle
- Floating or header-positioned toggle button
- Smooth transition between themes (transition-colors duration-200)
- Persist preference in localStorage

### Authentication
- GitHub login button with GitHub icon and "Sign in with GitHub" text
- Prominent on landing page if not authenticated
- User dropdown menu with logout option when authenticated

## Page Layouts

### Home/Landing Page
- Navigation header
- Search bar section (py-8)
- Tag filter row (if tags exist)
- Grid of post cards with spacing (gap-6)
- Empty state if no posts: "Start your tech journal today" with create post CTA
- Footer with minimal links

### New Post / Edit Post Page
- Full-screen editor interface
- Input field for title at top
- Tag input (type and press Enter to add)
- Split markdown editor/preview
- Publish/Save button (accent color, top-right)
- Discard/Cancel option

### Single Post Page
- Centered, max-width content column
- Post metadata header (title, date, tags, author)
- Rendered markdown content with generous line-height
- Edit/Delete buttons (only for post owner)
- Navigation back to home

### Search Results Page
- Search input at top
- Active filters display
- Filtered post cards grid
- "No results found" state with suggestions

## Animations
Use sparingly:
- Smooth theme transition
- Subtle hover states on cards and buttons
- Page transitions: simple fade-in

## Images
**No large hero images required.** This is a text-first, content-focused application. 

**User Avatars**: GitHub profile pictures displayed at 40px rounded-full in navigation and 64px on post pages

**Placeholder States**: Use subtle icon or text-based placeholders for empty states

## Accessibility
- Proper heading hierarchy (h1, h2, h3)
- ARIA labels for icon buttons
- Keyboard navigation support for all interactive elements
- Focus states clearly visible in both themes
- Sufficient color contrast ratios in both light and dark modes

## Responsive Behavior
- Mobile: Single column, collapsible navigation
- Tablet: Begin introducing 2-column grids
- Desktop: Full split-screen editor, 2-column post grids
- Editor on mobile: Stack editor above preview with tab toggle

This design creates a professional, usable developer journal that feels modern yet timeless, prioritizing the writing and reading experience above all else.