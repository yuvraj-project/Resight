---
name: Resight Vision
colors:
  surface: '#fbf9f3'
  surface-dim: '#dcdad4'
  surface-bright: '#fbf9f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ed'
  surface-container: '#f0eee8'
  surface-container-high: '#eae8e2'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c18'
  on-surface-variant: '#41484b'
  inverse-surface: '#30312d'
  inverse-on-surface: '#f3f1eb'
  outline: '#71787b'
  outline-variant: '#c0c8cb'
  surface-tint: '#366574'
  primary: '#002832'
  on-primary: '#ffffff'
  primary-container: '#063f4d'
  on-primary-container: '#7caabb'
  inverse-primary: '#9fcedf'
  secondary: '#226773'
  on-secondary: '#ffffff'
  secondary-container: '#aaeaf8'
  on-secondary-container: '#276b77'
  tertiary: '#312100'
  on-tertiary: '#ffffff'
  tertiary-container: '#4c3503'
  on-tertiary-container: '#bf9e63'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#baeafc'
  primary-fixed-dim: '#9fcedf'
  on-primary-fixed: '#001f27'
  on-primary-fixed-variant: '#1b4d5b'
  secondary-fixed: '#adedfb'
  secondary-fixed-dim: '#91d1de'
  on-secondary-fixed: '#001f25'
  on-secondary-fixed-variant: '#004e5a'
  tertiary-fixed: '#ffdea7'
  tertiary-fixed-dim: '#e5c183'
  on-tertiary-fixed: '#271900'
  on-tertiary-fixed-variant: '#5b4310'
  background: '#fbf9f3'
  on-background: '#1b1c18'
  surface-variant: '#e4e2dd'
  surface-white: '#FFFFFF'
  ink-dark: '#031F26'
  gold-glint: '#D4BB8D'
typography:
  display-hero:
    fontFamily: Sora
    fontSize: 72px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  eyebrow:
    fontFamily: Sora
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.5'
    letterSpacing: 0.15em
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.02em
  button:
    fontFamily: Sora
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  section-gap-desktop: 120px
  section-gap-mobile: 64px
  gutter: 24px
  container-max: 1280px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system for Resight Eyecare & Eyewear is built on a **Luxury Boutique** aesthetic, blending the precision of high-end optometry with the allure of a fashion house. The brand personality is sophisticated, editorial, and curated, intentionally distancing itself from sterile medical environments.

The visual direction follows **Modern Minimalism** with a focus on asymmetrical layouts and high-contrast typography. It utilizes "Premium Whitespace" to allow product photography—treated as art—to breathe. The user experience is designed for "Visual Browsing," where the UI facilitates discovery and high-intent inquiry rather than transactional e-commerce clutter.

## Colors
The palette is a sophisticated interplay of deep architectural tones and warm, organic neutrals.

- **Primary (Deep Teal):** Used for core brand moments, navigation backgrounds, and primary action states. It provides the "anchor" of professional trust.
- **Secondary (Rich Teal):** Reserved for hover states and secondary interactive elements to provide depth without breaking the monochromatic teal foundation.
- **Tertiary Accent (Warm Champagne Gold):** Used sparingly for "The Glint"—dividers, eyebrows, and premium badges. It signals luxury and craftsmanship.
- **Background (Soft Warm Off-White):** The primary canvas. This color should be used for large section backgrounds to feel warmer and more inviting than pure white.
- **Surface (White):** Used for cards and interactive components to create a subtle "lift" against the off-white background.

## Typography
The system uses a high-contrast typographic scale to establish an editorial feel.

- **Headlines:** Sora provides a geometric, modern structure. Large display sizes use tight tracking and leading to feel like a fashion magazine.
- **Body:** Manrope is chosen for its exceptional legibility and neutral tone, ensuring clinical information and product details are easy to digest.
- **Eyebrows:** Always use the `eyebrow` style in Gold or Primary Teal to introduce sections.
- **Visual Hierarchy:** Contrast is achieved through size and whitespace rather than heavy weights. Avoid using weights above 600 for body text to maintain a light, airy feel.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy on desktop (12 columns) with a generous `section-gap` to prevent visual fatigue.

- **Editorial Asymmetry:** Occasionally break the grid by offsetting images or text blocks to create a high-fashion, non-linear browsing experience.
- **Mobile Behavior:** Content reflows to a single column. Use horizontal carousels for product cards to maintain a compact vertical footprint while allowing "endless" browsing.
- **Margins:** Desktop margins are set at a minimum of 80px to push content toward the center, creating a "boutique" focal point. Mobile margins are a strict 20px.

## Elevation & Depth
Resight uses **Tonal Layering** and **Subtle Blurs** rather than traditional shadows.

- **Surface Tiers:** Depth is communicated by placing White (`#FFFFFF`) cards on the Soft Warm Off-White (`#F7F5EF`) background. This provides a clean, "layered paper" look.
- **Glassmorphism:** The global header uses a high-density backdrop blur (20px) with a 90% opacity White fill. This maintains context of the imagery beneath while ensuring navigation legibility.
- **Interactive Depth:** Only the primary "Enquiry" cards and active product cards receive an `Ambient Shadow`—a very large, low-opacity (5%) Teal-tinted shadow—on hover to simulate a gentle lift.
- **Borders:** Use 1px solid lines in `Warm Champagne Gold` or `Light Warm Gray` for structural dividers, keeping them razor-thin to maintain a premium feel.

## Shapes
The shape language is **Structured and Softened**. We use "Soft" roundedness (4px - 12px) to ensure the UI feels modern and approachable, but never "bubbly" or "childish."

- **Primary Buttons:** Subtle 4px radius to maintain a professional, sharp edge.
- **Product Cards & Images:** 8px radius (`rounded-lg`) to gently frame photography.
- **Badges:** Pill-shaped (fully rounded) but small in scale to act as distinct "stamps" of quality.

## Components
Consistent component styling reinforces the "Fashion Eyewear" narrative.

- **Primary Buttons:** Filled `Deep Teal` with `White` Sora caps text. No icons unless it’s the "WhatsApp" action. High-padding (16px 32px) for a luxurious feel.
- **Secondary Buttons:** Ghost style with a 1px `Deep Teal` border. Use for less critical actions like "View Specifications."
- **Product Cards:** Minimalist. Large image at the top, `label-sm` for the brand name in Gold, and `body-md` for the frame model. No "Buy Now" buttons; instead, a "View Details" text link or full-card click.
- **Input Fields:** Bottom-border only or very light gray outlines. Labels should use the `label-sm` style. Focus states transition the border to `Deep Teal`.
- **Mobile Sticky CTA:** A fixed bar at the bottom of the viewport containing two primary actions: "Book Appointment" (Primary Teal) and "WhatsApp Enquiry" (Rich Teal with icon).
- **Chips/Badges:** Small, uppercase text in `eyebrow` style. Used for "New Arrival," "Titanium," or "Handmade."