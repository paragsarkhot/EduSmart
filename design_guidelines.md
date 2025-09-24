# Smart Education Platform Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern learning platforms like Coursera, Udemy, and Khan Academy, focusing on clean, accessible design that prioritizes content consumption and progress visualization.

## Core Design Elements

### Color Palette
**Primary Purple Brand Colors:**
- Primary: 258 85% 55% (vibrant purple)
- Primary Dark: 258 85% 45% (darker purple for contrast)
- Primary Light: 258 60% 85% (light purple for backgrounds)

**Supporting Colors:**
- Background Light: 0 0% 98% (near white)
- Background Dark: 220 15% 10% (dark mode background)
- Text Primary: 220 20% 15% (dark gray)
- Text Secondary: 220 10% 55% (medium gray)
- Success: 140 70% 45% (green for progress)
- Warning: 45 90% 55% (orange for notifications)

### Typography
- **Primary Font**: Inter (Google Fonts) - clean, readable for UI
- **Display Font**: Poppins (Google Fonts) - friendly headers
- **Sizes**: text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Layout System
**Spacing Units**: Consistent use of Tailwind units 2, 4, 6, 8, 12, 16
- **Micro spacing**: p-2, m-2 (8px)
- **Component spacing**: p-4, m-4 (16px) 
- **Section spacing**: p-8, m-8 (32px)
- **Page spacing**: p-12, m-12 (48px)

### Component Library

**Navigation:**
- Fixed header with logo, main nav, user avatar
- Sidebar navigation for dashboard sections
- Breadcrumb navigation for course hierarchy

**Course Cards:**
- Image thumbnail, title, instructor, progress bar
- Hover effects with subtle shadow elevation
- Consistent 16:9 aspect ratio for course images

**Progress Visualization:**
- Circular progress indicators for course completion
- Linear progress bars for individual lessons
- Achievement badges with purple accent colors

**Content Display:**
- Clean video player interface with custom controls
- PDF viewer with navigation sidebar
- Assignment cards with status indicators

**Data Displays:**
- Dashboard widgets with subtle borders
- Statistics cards with icon integration
- Course timeline with milestone markers

### Responsive Design
- **Mobile**: Single column, collapsible sidebar
- **Tablet**: Two-column layout, persistent navigation
- **Desktop**: Three-column with fixed sidebar

### Visual Treatment
**Gradients**: Subtle purple gradients (258 60% 70% to 258 80% 50%) for hero sections and call-to-action elements.

**Background Treatments**: Light purple tinted backgrounds (258 30% 97%) for content sections, maintaining high contrast for readability.

**Shadows**: Soft, elevated shadows for cards and modals using purple-tinted shadows instead of gray.

## Images
**Hero Image**: Large, inspiring image of students learning with technology (laptop, tablets) with purple overlay gradient. Place on landing page hero section.

**Course Thumbnails**: Professional course imagery representing different subjects (coding, design, business). Maintain 16:9 aspect ratio consistently.

**Empty States**: Friendly illustrations for empty course lists, completed assignments, encouraging continued learning.

**Avatar Placeholders**: Circular profile images for instructors and students with purple accent borders.