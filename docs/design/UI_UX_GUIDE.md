Pi Pantry UI/UX Guide

Status: Approved design standardApplies to: All Pi Pantry frontend screens and reusable UI componentsApproved concept: Concept 1 — Fresh & NaturalReference image: docs/design/PI_PANTRY_UI_CONCEPT_1.png

1. Purpose

This document is the visual and interaction source of truth for Pi Pantry.

All frontend work must follow this guide unless a later approved design document explicitly replaces it. Codex must not invent a different visual direction, introduce a conflicting component style, or redesign pages without being asked.

Pi Pantry should feel like a polished, welcoming recipe application rather than an administration dashboard. The interface should remain simple enough for nontechnical users while still looking professional enough to serve as a portfolio-quality application.

2. Approved Visual Direction

Pi Pantry uses the Fresh & Natural design concept.

The application should feel:

Clean

Bright

Calm

Fresh

Friendly

Modern

Recipe-focused

Mobile-first

Easy to scan

Uncluttered

The primary visual identity is built around soft green accents, generous white space, rounded surfaces, high-quality food imagery, subtle borders, and light shadows.

The design must avoid looking overly corporate, dark, dense, technical, or dashboard-heavy.

3. Core Design Principles

3.1 Content comes first

Recipe names, photographs, ingredients, cooking time, difficulty, and instructions should be visually prioritized over controls and technical metadata.

3.2 Keep the interface calm

Use spacing, grouping, and typography to organize information. Avoid excessive borders, bright competing colors, oversized icons, and dense blocks of controls.

3.3 Mobile-first behavior

Every page must be usable on a phone without horizontal scrolling. Desktop layouts should expand the mobile experience rather than becoming a separate application.

3.4 Consistency over novelty

Reuse the same card, button, input, navigation, tab, badge, modal, and spacing patterns throughout the application.

3.5 Progressive disclosure

Show the most important actions first. Advanced options should appear only when needed through menus, expandable sections, dialogs, or settings pages.

3.6 Accessibility is required

Color must never be the only indicator of meaning. Controls need visible focus states, readable contrast, semantic labels, and sufficiently large touch targets.

4. Color System

Use CSS variables or design tokens. Do not hard-code slightly different shades throughout the application.

:root {
  --color-primary-50: #f3f8f0;
  --color-primary-100: #e6f1df;
  --color-primary-200: #cfe3c2;
  --color-primary-300: #afd09e;
  --color-primary-400: #88b978;
  --color-primary-500: #659e58;
  --color-primary-600: #4f8144;
  --color-primary-700: #3f6638;
  --color-primary-800: #35522f;
  --color-primary-900: #2c4428;

  --color-background: #f8faf7;
  --color-surface: #ffffff;
  --color-surface-muted: #f3f6f1;
  --color-border: #e2e8df;
  --color-border-strong: #ccd6c7;

  --color-text-primary: #172016;
  --color-text-secondary: #5e695c;
  --color-text-muted: #879184;
  --color-text-inverse: #ffffff;

  --color-warning: #d99522;
  --color-danger: #c84f4f;
  --color-success: #4f8144;
  --color-info: #4d7898;
}

Color usage rules

Use white for primary cards and content surfaces.

Use --color-background for the page background.

Use green primarily for active navigation, primary actions, selected states, checkboxes, links, and important accents.

Avoid filling large portions of the screen with strong green.

Use warm gold only for ratings, featured states, or subtle highlights.

Use red only for destructive actions, errors, and critical warnings.

Do not introduce blue or orange as competing brand colors.

5. Typography

Preferred font stack:

font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
  "Segoe UI", sans-serif;

If Inter is not bundled, the system font stack is acceptable.

Type scale

Token

Size

Weight

Typical use

Display

2.25rem

700

Rare marketing-style heading

H1

1.75rem

700

Page title

H2

1.375rem

650

Main section heading

H3

1.125rem

650

Card group or subsection

Body large

1rem

400

Introductory text

Body

0.9375rem

400

Default content

Body small

0.8125rem

400

Metadata and helper text

Label

0.8125rem

600

Inputs, tabs, badges

Caption

0.75rem

500

Secondary metadata

Typography rules

Use sentence case, not title case, for buttons and labels.

Avoid all-caps except for small technical labels when necessary.

Keep recipe titles to two lines maximum on cards.

Use strong weight sparingly to preserve hierarchy.

Body copy should use comfortable line-height between 1.45 and 1.65.

6. Spacing and Layout Tokens

Use an 8-point spacing rhythm with limited 4-point adjustments.

:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
}

Layout rules

Desktop content should use a centered max-width container.

Recommended maximum content width: 1440px.

Standard desktop page padding: 24px to 32px.

Standard mobile page padding: 16px.

Maintain generous separation between page sections.

Avoid full-width text blocks on large monitors.

Keep reading-oriented content narrower than browsing grids.

7. Shape, Borders, and Elevation

Border radius

:root {
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 22px;
  --radius-pill: 999px;
}

Recommended usage:

Inputs and compact controls: 10px–12px

Buttons: 10px–12px

Recipe cards: 14px–16px

Large panels and modals: 18px–22px

Badges and chips: pill radius

Borders

Use thin, low-contrast borders:

border: 1px solid var(--color-border);

Shadows

Use subtle elevation only.

--shadow-sm: 0 1px 2px rgba(23, 32, 22, 0.05);
--shadow-md: 0 6px 18px rgba(23, 32, 22, 0.08);
--shadow-lg: 0 14px 34px rgba(23, 32, 22, 0.12);

Cards should normally use either a border or a subtle shadow. Avoid heavy shadows and floating glass effects.

8. Application Shell

Desktop

Use a left sidebar and a primary content region.

Sidebar requirements:

Pi Pantry wordmark and leaf icon at the top

Navigation items with icons and labels

Active item shown with a pale green filled background

Settings near the bottom

User profile block at the bottom when authentication exists

Sidebar should remain visually light and narrow

Suggested navigation order:

Discover

Favorites

Collections

Meal plan

Settings

The sidebar may be hidden or collapsed at narrower desktop widths.

Mobile

Use a top header and fixed bottom navigation.

Bottom navigation should contain no more than five destinations:

Discover

Favorites

Collections or meal plan

Settings

Use icons with short labels. The active destination uses the primary green.

Mobile pages must account for safe-area insets and the fixed navigation height.

9. Header and Search

The main browsing pages should place search near the top of the content.

Search field characteristics:

Full-width within its container

Search icon on the left

Optional filter or tune icon on the right

Soft gray or pale green background

No harsh border

Placeholder example: Search recipes, ingredients, or cuisines...

Desktop may combine the search field with notification or profile controls. Mobile should keep the header compact.

10. Recipe Cards

Recipe cards are the most important repeated component in the application.

Required card content

High-quality recipe image

Recipe title

Rating or featured indicator when available

Cooking time

Optional difficulty

Optional cuisine or category

Optional favorite action

Card appearance

White surface

Rounded corners

Subtle border or shadow

Image placed at the top

Consistent image aspect ratio

Content aligned cleanly beneath the image

Comfortable internal padding

Image behavior

Use object-fit: cover.

Do not stretch images.

Use a neutral placeholder when an image is unavailable.

Add lazy loading for browsing grids.

Desktop behavior

Cards should appear in responsive grids. Avoid overly narrow cards. A normal desktop row should show approximately three to five cards depending on viewport width.

Mobile behavior

Use either:

Compact horizontal cards for search and discovery lists, or

Two-column cards only when text remains readable.

Interaction

Entire card should be clickable.

Favorite button should remain independently clickable.

Hover may raise the card slightly on pointer devices.

Keyboard focus must be visible.

11. Discover Page

The Discover page should be the primary landing screen.

Recommended structure:

Header and search

Featured or recommended recipes

Recently viewed

Categories or collections

Additional discovery sections

Desktop should show content in horizontally scannable rows or balanced grids. Mobile should use compact vertical sections with clear View all links.

Do not overload the first screen with analytics, technical status, or administrative controls.

12. Recipe Detail Page

The recipe detail screen should feel editorial and food-focused.

Top section

Large hero image

Back action

Favorite action

Overflow menu when required

Recipe title

Rating

Total time

Difficulty

Short description

Category badges

Tabs

Recommended tabs:

Overview

Ingredients

Instructions

Notes

On mobile, tabs may scroll horizontally if required, but all labels should remain readable.

Ingredients

Include serving controls when available.

Use checkboxes for ingredients.

Keep quantities aligned and readable.

Checked ingredients should remain legible rather than disappearing.

Instructions

Display steps in a clear numbered sequence.

Each step should have sufficient spacing.

Optional images or timers may appear within steps later.

Reading width

Long descriptions and instructions should not stretch across the entire desktop viewport.

13. Collections Page

Collections should appear as clean cards or rows with:

Collection name

Small preview image or image stack

Recipe count

Optional description

Optional owner or sharing status after accounts are added

Provide a clearly visible New collection action without making it dominate the page.

14. Favorites Page

Favorites should use the same recipe card system as Discover.

Include:

Clear page heading

Search or filtering when the list grows

Helpful empty state

Fast unfavorite action

Empty-state example:

Your favorite recipes will appear here. Save a recipe by selecting its heart icon.

15. Meal Plan Page

Meal planning should use a calm weekly layout.

Desktop:

Week selector at the top

One row or card per day

Assigned recipes shown with thumbnail and title

Clear Add recipe action

Mobile:

Vertical day list

Compact recipe rows

Easy previous/next week controls

Avoid spreadsheet-like density.

16. Forms and Inputs

Inputs

Labels must remain visible.

Do not rely on placeholders as labels.

Use clear helper and error text.

Use pale borders and green focus rings.

Buttons

Primary button:

Green background

White text

Medium weight

Rounded corners

Clear hover, active, disabled, and focus states

Secondary button:

White or muted surface

Neutral border

Dark text

Destructive button:

Reserved for delete and irreversible actions

Red styling

Confirmation required for high-impact actions

Minimum sizes

Minimum touch target: 44px × 44px

Inputs and standard buttons should generally be at least 44px tall

17. Modals, Drawers, and Menus

Use modals for focused decisions or compact forms.

Use drawers on mobile for filters and secondary controls.

Use dropdown menus for infrequent actions.

Avoid stacking multiple modals.

Provide visible close actions and keyboard escape support.

Preserve unsaved work warnings when appropriate.

18. Feedback States

Every data-driven screen must account for:

Loading

Empty

Success

Error

Offline or unavailable server

Loading

Prefer skeleton placeholders that resemble the final layout. Avoid blocking the entire page with a spinner when only one section is loading.

Success

Use short toast messages for completed actions such as saving, favoriting, importing, or deleting.

Errors

Explain what failed and what the user can do next. Avoid exposing stack traces or raw server errors.

19. Motion and Interaction

Motion should be subtle and functional.

Recommended durations:

Small hover or focus transition: 120–180ms

Drawer, dialog, or page transition: 180–260ms

Acceptable motion:

Slight card lift on hover

Soft fade for page content

Smooth drawer and modal transitions

Animated favorite state

Skeleton loading shimmer

Avoid:

Large bouncing effects

Constant animation

Parallax

Delayed navigation

Motion that interferes with reading

Respect prefers-reduced-motion.

20. Responsive Breakpoints

Recommended breakpoints:

--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;

These are guidelines, not excuses to force layouts into fixed device categories. Components should respond naturally to available width.

Required checks:

320px phone width

375px phone width

430px large phone width

768px tablet width

1024px small desktop width

1440px desktop width

21. Accessibility Requirements

All frontend work must meet the following baseline:

Semantic HTML elements

Keyboard-accessible controls

Visible keyboard focus

Text alternatives for meaningful images

Form labels associated with inputs

Error messages connected to invalid fields

Sufficient color contrast

No color-only state communication

Proper heading hierarchy

Touch targets of at least 44px

Reduced-motion support

Target WCAG 2.2 AA where practical.

22. Iconography

Use one consistent outline icon set across the application.

Recommended choice: Lucide icons.

Rules:

Do not mix multiple icon families.

Use consistent stroke weight.

Pair unfamiliar icons with labels.

Do not use decorative icons excessively.

Use the leaf icon as the primary Pi Pantry brand mark.

23. Branding

Name

Always display the product name as:

Pi Pantry

Logo direction

Use a simple leaf-based mark paired with the Pi Pantry wordmark.

The logo should feel natural and modern. Avoid detailed illustrations, gradients, mascots, or overly playful typography.

Voice

Interface copy should be:

Friendly

Direct

Encouraging

Brief

Nontechnical

Example:

Preferred:

We couldn't save this recipe. Check your connection and try again.

Avoid:

POST /api/v1/recipes returned HTTP 500.

24. Implementation Rules for Codex

Codex must:

Read this guide before creating or modifying frontend UI.

Review docs/design/PI_PANTRY_UI_CONCEPT_1.png when visual context is needed.

Reuse existing components before creating new visual patterns.

Use design tokens for color, spacing, typography, radius, and elevation.

Preserve mobile responsiveness for every change.

Implement loading, empty, error, hover, focus, active, and disabled states where applicable.

Keep accessibility requirements intact.

Avoid adding new dependencies solely for visual novelty.

Avoid redesigning unrelated screens during a scoped work order.

Note any necessary deviation from this guide before implementing it.

Codex must not:

Replace the approved green visual identity with another primary color.

Introduce dark mode unless a work order explicitly requests it.

Add glassmorphism, neon effects, heavy gradients, or oversized shadows.

Create inconsistent one-off buttons, cards, inputs, or modals.

Turn user-facing pages into dense administrative dashboards.

Copy another commercial product pixel-for-pixel.

Sacrifice accessibility for aesthetics.

25. Definition of UI Completion

A frontend task is not complete until:

It follows the approved Fresh & Natural design direction.

It works at mobile and desktop widths.

It uses shared components and design tokens.

It has visible focus and interaction states.

It includes reasonable loading, empty, and error states.

It does not introduce horizontal scrolling on supported mobile widths.

It has been checked against this document and the approved concept image.

26. Future Design Changes

Any major visual change should be documented and approved before implementation.

Examples of major changes:

New primary brand color

Dark mode

New navigation model

New typography system

Major recipe-card redesign

New desktop application shell

New mobile navigation pattern

Minor refinements may be made when they preserve the approved visual identity and improve accessibility, responsiveness, or consistency.
