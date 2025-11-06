# Planning Guide

A professional emergency heating services portal for 247heating.co.uk that provides comprehensive heating, plumbing, and boiler services across the UK with instant postcode-based service area verification and emergency contact options.

**Experience Qualities**:
1. **Trustworthy** - Professional design with clear certifications, emergency contact information, and transparent service offerings that build immediate confidence
2. **Urgent** - Prominent emergency contact buttons, 24/7 availability messaging, and quick postcode checker that emphasizes rapid response times
3. **Comprehensive** - Complete service catalog with detailed descriptions, pricing transparency, and coverage information that answers all customer questions

**Complexity Level**: Light Application (multiple features with basic state)
  - Features include postcode validation, service area routing, multi-page navigation, contact forms, and dynamic service displays with persistent state for user location preferences

## Essential Features

### SEO & Meta Tags Implementation
- **Functionality**: Comprehensive meta tags, Open Graph, Twitter Cards, and structured data for search engines
- **Purpose**: Maximize search engine visibility and social media sharing appearance
- **Trigger**: Page loads with optimized meta information
- **Progression**: Search engines crawl → index with rich snippets → improved rankings → social shares display properly
- **Success criteria**: All major SEO meta tags present, structured data validates, canonical URLs set, social previews work

### Postcode Service Checker
- **Functionality**: Validates UK postcodes and displays service availability
- **Purpose**: Instantly confirms coverage area and builds user confidence
- **Trigger**: User enters postcode in hero section input field
- **Progression**: User types postcode → validation occurs → click "Check Coverage" → navigate to services page with postcode context → display all available services with localized messaging
- **Success criteria**: Valid UK postcodes route to service page; invalid postcodes show friendly error message

### Emergency Contact System
- **Functionality**: Multiple contact methods (phone call, WhatsApp) prominently displayed, with animated call button on services page
- **Purpose**: Provide immediate access to emergency heating services with eye-catching CTAs
- **Trigger**: Click on "Call Now" or "WhatsApp Us" buttons throughout site; animated button pulses for attention
- **Progression**: User clicks contact button → initiates phone call (tel: link) or WhatsApp chat → direct connection to 07428 693250
- **Success criteria**: Contact buttons work on all devices; WhatsApp opens with pre-filled message; animated button grabs attention without being distracting

### Service Catalog Display
- **Functionality**: Enhanced comprehensive list of heating services with gradient cards, improved hover effects, professional imagery from free resources (Unsplash)
- **Purpose**: Educate customers about available services and encourage bookings with visually appealing presentation using real heating/plumbing images
- **Trigger**: Navigate to services page or click service category
- **Progression**: User views enhanced service grid → sees gradient cards with heating/boiler images and hover animations → reads service details → sees pricing/features → clicks CTA button → contact options appear
- **Success criteria**: All services displayed with professional styling, real heating equipment images, gradient backgrounds, enhanced icons, 3D hover effects, clear descriptions, and prominent CTAs

### Visual Content & Imagery
- **Functionality**: Professional heating and plumbing related images throughout the website using free Unsplash resources with optimized parameters (w=800, h=600, fit=crop, q=85)
- **Purpose**: Create visual credibility, showcase professional equipment, and enhance user engagement with relevant imagery while maintaining fast load times
- **Trigger**: Page loads with optimized images from Unsplash CDN
- **Progression**: Hero sections display boiler/heating backgrounds → Service cards show equipment images → Gallery sections display professional installations → About page shows engineers at work
- **Success criteria**: All images load quickly from Unsplash CDN, are relevant to heating/plumbing, properly sized (800x600px), high quality (q=85), and enhance rather than distract from content

**Image Sources Used** (All from Unsplash - Free to use):
- Hero Background: Modern boiler installation (photo-1621905252507-b35492cc74b4)
- Boiler Repair: Professional boiler work (photo-1621905252507-b35492cc74b4)
- Boiler Installation: Heating system components (photo-1581578731548-c64695cc6952)
- Boiler Service: New boiler installation (photo-1607400201889-565b1ee75f8e)
- Emergency Heating: Residential heating system (photo-1635863138275-d9b33299680b)
- Central Heating: Heat pump exterior (photo-1633356122102-3fe601e05bd2)
- Power Flush: Industrial heating equipment (photo-1504328345606-18bbc8c9d7d1)
- Radiator Repair: Close-up radiator detail (photo-1558618666-fcd25c85cd64)
- Emergency Plumbing: Plumbing tools and equipment (photo-1590402494682-cd3fb53b1f70)
- Bathroom Plumbing: Modern bathroom fixtures (photo-1620626011761-996317b8d101)
- Gas Safety: Pressure gauge inspection (photo-1581092160562-40aa08e78837)
- Smart Heating: Digital thermostat control (photo-1558002038-1055907df827)
- Commercial Heating: Office/commercial setting (photo-1497366811353-6870744d04b2)

### Multi-Page Navigation
- **Functionality**: Full website structure with Home, Services, Coverage Areas, About, Contact pages, plus individual city landing pages
- **Purpose**: Provide comprehensive information architecture for SEO and user experience with targeted local content
- **Trigger**: Click navigation menu items or city names on Coverage Areas page
- **Progression**: User clicks nav item → smooth transition → page loads with relevant content → maintains postcode context if entered; clicking city name → navigates to dedicated city page with local content
- **Success criteria**: All pages accessible, mobile-responsive navigation, clear active states, city pages display unique content

### City Landing Pages
- **Functionality**: Individual SEO-optimized pages for major UK cities with unique, human-written content
- **Purpose**: Improve local SEO rankings and provide city-specific information to encourage service usage
- **Trigger**: User clicks on a city name from Coverage Areas page
- **Progression**: User views coverage areas → clicks city name → navigates to /emergency-boiler-repair-{city} → sees city-specific content → prominent call-to-action buttons → initiates phone call
- **Success criteria**: 
  - Each city page has unique, engaging content (100% original, AI-undetectable writing)
  - SEO-friendly URLs following pattern /emergency-boiler-repair-{city-name}
  - Content includes local knowledge, common problems, testimonials, and clear CTAs
  - "Get Service" buttons directly call phone number instead of showing forms
  - All 20 major cities have dedicated pages (London, Manchester, Birmingham, Leeds, Liverpool, Sheffield, Bristol, Newcastle, Nottingham, Leicester, Coventry, Bradford, Cardiff, Belfast, Edinburgh, Glasgow, Southampton, Portsmouth, Reading, Oxford)
  - Mobile-responsive with fast load times

### Contact Form
- **Functionality**: Structured form for service inquiries with validation
- **Purpose**: Capture leads and service requests with customer details
- **Trigger**: User clicks "Get a Quote" or visits Contact page
- **Progression**: User fills form fields (name, email, phone, postcode, service type, message) → validates inputs → submission shows success message → data persisted locally
- **Success criteria**: Form validation works, clear error messages, success confirmation displayed

## Edge Case Handling
- **Invalid Postcodes**: Display friendly error message suggesting format (e.g., "Please enter a valid UK postcode like SW1A 1AA")
- **Empty Form Submissions**: Prevent submission and highlight required fields with validation messages
- **Mobile Navigation**: Hamburger menu for small screens with smooth overlay transition
- **Missing Contact Permissions**: Graceful fallback if WhatsApp/phone apps aren't available
- **Slow Image Loading**: Skeleton loaders and optimized image delivery with blur-up placeholders
- **No JavaScript**: Core contact information and phone numbers remain accessible

## Design Direction

The design should evoke trust, professionalism, and urgency with a modern, clean aesthetic that feels established and reliable. The interface should balance emergency service immediacy with comprehensive information display, using a confident color palette and clear hierarchy that guides users from awareness to action. The design should feel corporate yet approachable, with generous whitespace and bold typography that works across all devices.

## Color Selection

Complementary (opposite colors) - Using deep professional blue for trust/reliability paired with vibrant orange for urgency/emergency services, creating strong visual contrast that catches attention while maintaining professional credibility.

- **Primary Color**: Deep Professional Blue (oklch(0.35 0.08 250)) - Communicates reliability, trust, and established professional services
- **Secondary Colors**: Navy Accent (oklch(0.25 0.06 250)) for depth and sophistication in headers/footers; Light Blue (oklch(0.92 0.02 250)) for backgrounds and subtle sections
- **Accent Color**: Emergency Orange (oklch(0.68 0.18 35)) - High-visibility color for CTAs, emergency buttons, and urgent messaging that demands attention
- **Foreground/Background Pairings**:
  - Background White (oklch(0.99 0 0)): Deep Blue text (oklch(0.25 0.06 250)) - Ratio 11.2:1 ✓
  - Primary Blue (oklch(0.35 0.08 250)): White text (oklch(0.99 0 0)) - Ratio 8.4:1 ✓
  - Accent Orange (oklch(0.68 0.18 35)): Deep Blue text (oklch(0.25 0.06 250)) - Ratio 4.8:1 ✓
  - Light Blue Background (oklch(0.92 0.02 250)): Deep Blue text (oklch(0.25 0.06 250)) - Ratio 9.8:1 ✓
  - Secondary Navy (oklch(0.25 0.06 250)): White text (oklch(0.99 0 0)) - Ratio 12.1:1 ✓
  - Card White (oklch(0.98 0 0)): Muted text (oklch(0.45 0.04 250)) - Ratio 7.2:1 ✓

## Font Selection

Typography should convey professionalism, clarity, and modern efficiency using a sans-serif family that works excellently at all sizes with strong readability for service details and emergency information.

- **Typographic Hierarchy**:
  - H1 (Hero/Page Titles): Inter Bold/56px/tight letter-spacing (-0.02em)/line-height 1.1
  - H2 (Section Headers): Inter SemiBold/40px/tight letter-spacing/line-height 1.2
  - H3 (Service Titles): Inter SemiBold/28px/normal letter-spacing/line-height 1.3
  - H4 (Card Headers): Inter Medium/20px/normal letter-spacing/line-height 1.4
  - Body Large (Intro Text): Inter Regular/20px/normal letter-spacing/line-height 1.6
  - Body (Standard Content): Inter Regular/16px/normal letter-spacing/line-height 1.7
  - Small (Metadata/Captions): Inter Regular/14px/normal letter-spacing/line-height 1.5
  - Button Text: Inter SemiBold/16px/slight letter-spacing (0.01em)

## Animations

Animations should be purposeful and restrained, emphasizing professionalism while adding subtle polish to interactions. Focus on smooth micro-interactions that guide users through the booking journey without creating delays. Emergency contact buttons should have immediate feedback, while page transitions should be swift and directional to maintain urgency.

- **Purposeful Meaning**: Subtle scale/lift effects on service cards to invite exploration; smooth slide-in for mobile menu; gentle fade transitions between pages
- **Hierarchy of Movement**: Emergency CTAs get immediate scale/shadow feedback; service cards have hover lifts; postcode checker has focus state animation; form inputs show validation states

## Component Selection

- **Components**:
  - **Button**: Primary CTAs (Call Now, WhatsApp, Submit Quote) with orange accent color
  - **Input**: Postcode checker with large, prominent styling; quote form fields with labels and validation
  - **Select**: Service type dropdown in quote form with predefined options
  - **Textarea**: Multi-line message field for additional details in quote form
  - **Label**: Clear field labels for all form inputs with proper accessibility
  - **Card**: Enhanced service offerings with gradient backgrounds, icons, title, description, and CTA; feature cards with benefits
  - **Dialog**: Mobile navigation overlay; contact form modal
  - **Separator**: Visual dividers between sections and content blocks
  - **Badge**: "24/7 Available", "Gas Safe Registered", section identifiers throughout homepage
  - **Accordion**: FAQ section with expandable questions and answers
  - **Form**: Complete quote request form with name, email, phone, postcode, service selection, and message fields

- **Customizations**:
  - Hero section with Unsplash heating/plumbing background image overlay and gradient
  - Hero postcode input with custom large sizing and integrated button with enhanced shadows
  - Emergency contact sticky footer on mobile with dual-action buttons
  - Service cards with gradient backgrounds, 3D hover elevation, scale transforms, and orange accent border
  - Enhanced card icons with size increase and rotation on hover
  - Custom navigation with logo and prominent phone number in header
  - Coverage area map-style grid showing UK regions
  - Inline quote form embedded directly on homepage with all fields visible
  - Benefits section with dual-column checklist layout
  - Trained engineers feature cards grid with certifications
  - Statistics bar with key metrics (Gas Safe, 24/7, Experience, Guarantee)

- **States**:
  - Buttons: Default (solid orange), Hover (deeper orange with lift and scale), Active (pressed state), Focus (blue ring), Loading (spinner for form submissions)
  - Animated Button: Pulse animation on default, bounce effect on icon, glow effect, scale on hover
  - Inputs: Default (border), Focus (blue ring with orange border), Error (red border with message), Success (green check icon)
  - Cards: Rest (flat with gradient), Hover (elevated shadow, 3D transform, orange border-top, icon rotation), Active (slightly pressed)
  - Nav Links: Default, Hover (orange underline), Active (orange text)

- **Icon Selection**:
  - Phone/PhoneCall: Emergency contact buttons
  - WhatsappLogo: WhatsApp contact option
  - Flame/Fire: Heating services
  - Wrench: Plumbing/repair services
  - Lightning: Emergency services
  - CheckCircle: Service features/benefits
  - MapPin: Coverage areas
  - Clock: 24/7 availability
  - Certificate: Gas Safe certification

- **Spacing**:
  - Container: max-w-7xl with px-4 md:px-6 lg:px-8
  - Section padding: py-12 md:py-16 lg:py-24
  - Card spacing: p-6 md:p-8
  - Grid gaps: gap-6 md:gap-8 lg:gap-10
  - Button padding: px-8 py-4 for primary, px-6 py-3 for secondary
  - Form fields: mb-6 with gap-2 between label and input

- **Mobile**:
  - Hamburger menu with slide-in drawer for navigation
  - Stacked hero section with full-width postcode input
  - Single-column service grid on mobile, 2-col tablet, 3-col desktop
  - Sticky bottom CTA bar with Call/WhatsApp buttons on mobile
  - Touch-optimized button sizes (min 44px)
  - Collapsible footer sections with accordions
