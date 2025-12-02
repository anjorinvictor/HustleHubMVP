# HustleHub Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern marketplace platforms like Fiverr and Upwork, combined with student-friendly interfaces like Notion and Linear. The design prioritizes ease of use for students while maintaining professional credibility for freelance services.

## Brand Identity
**Primary Color**: Purple (#6A0DAD) - modern, energetic, and distinctive
**Theme**: Contemporary campus marketplace with professional polish
**Tone**: Approachable yet trustworthy, youthful without being juvenile

## Typography System
- **Primary Font**: Inter or DM Sans (Google Fonts)
- **Headings**: Bold (700) for hero headlines, Semi-bold (600) for section titles
- **Body Text**: Regular (400), medium line-height (1.6) for readability
- **Scale**: Hero (4xl-5xl), Section titles (2xl-3xl), Cards (lg-xl), Body (base)

## Layout & Spacing
**Container System**: max-w-6xl for content, max-w-7xl for full sections
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, and 20 for consistent rhythm
- Page padding: py-12 to py-20
- Section gaps: space-y-8 to space-y-12
- Card padding: p-6 to p-8
- Form spacing: space-y-4

## Core Components

### Landing Page (index.html)
- **Hero Section**: Full-width purple gradient background (from #6A0DAD to deeper purple), centered content, height of 80vh
- **Headline**: "HustleHub – UNILAG Student Gig Marketplace" in bold, large typography
- **CTA Buttons**: Two prominent buttons side-by-side - "Get Started" (filled purple) and "Login" (outlined white/purple)
- **Supporting Elements**: Brief tagline below headline, trust indicators (e.g., "Join 500+ UNILAG Students")
- **Optional Sections**: How It Works (3-column grid), Popular Categories (card grid), Testimonials

### Navigation Bar
- **Layout**: Horizontal navbar with logo left, navigation links center, auth buttons right
- **Logo**: "HustleHub" text with small icon
- **States**: Logged-out (Login/Sign Up buttons), Logged-in (Dashboard, Post Gig, Profile, Logout)
- **Mobile**: Hamburger menu collapse

### Authentication Pages (Register/Login)
- **Layout**: Centered card (max-w-md) on subtle gradient background
- **Card Design**: White background with subtle shadow, rounded corners (rounded-xl)
- **Form Elements**: Stacked inputs with purple focus rings, labels above fields
- **Primary Button**: Full-width purple button at bottom
- **Links**: Small links for "Already have account?" / "Need an account?"

### Dashboard
- **Header Section**: Welcome message with user's name prominently displayed
- **Action Button**: Purple "Post a Gig" button (top-right or below welcome)
- **Gig Display**: 2-3 column responsive grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- **Empty State**: Encouraging message with illustration if no gigs exist

### Gig Cards
- **Structure**: White card with border, hover elevation effect
- **Content Order**: Category badge (top), title (bold), description (truncated 2-3 lines), price (prominent), author name
- **Footer**: "Apply Now" button or "View Details" link
- **Layout**: Consistent height with flex layout for alignment

### Post Gig Page
- **Layout**: Centered form container (max-w-2xl)
- **Form Structure**: Large card with sections for: Title, Price, Category (dropdown), Description (textarea)
- **Input Styling**: Each field in its own section with spacing
- **Category Options**: Design, Writing, Marketing, Tech, Tutoring, Other
- **Submit Button**: Large purple button "Post Your Gig"

### Application Success Page
- **Layout**: Centered content with success icon/checkmark
- **Message**: Congratulatory headline + brief explanation
- **Actions**: "View All Gigs" and "Go to Dashboard" buttons
- **Visual**: Success icon in purple

## Interactive Elements
- **Buttons**: Rounded (rounded-lg), bold text, hover states with slight darkening
- **Links**: Purple text with underline on hover
- **Form Inputs**: Border with purple focus ring, rounded corners
- **Cards**: Subtle hover lift (shadow increase + slight transform)

## Images
**Hero Image**: Consider a background pattern or subtle texture overlay on gradient (optional)
**Illustrations**: Use simple, friendly illustrations for empty states and success pages
**Profile Icons**: Default avatar icons for users who haven't uploaded photos
**Category Icons**: Simple line icons for different gig categories

## Responsive Behavior
- **Mobile**: Single column layouts, stacked navigation, full-width cards
- **Tablet**: 2-column grids where applicable, maintained spacing
- **Desktop**: 3-column grids, horizontal navigation, optimal reading widths

## Footer
- **Content**: UNILAG branding acknowledgment, quick links (About, Contact, Terms), social media icons
- **Design**: Simple, centered layout with purple accent for links

This design balances student accessibility with marketplace professionalism, using the purple theme consistently to create brand recognition while maintaining clarity and usability.