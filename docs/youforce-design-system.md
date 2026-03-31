
# Youforce Design system

Welcome to Youforce Design System! Whether you're a seasoned professional looking for an optimised workflow or a newcomer eager to learn, Youforce design system is here to support your journey. Dive in, explore, and let your creativity soar.

---

# Welcome to the Youforce Design System

The Youforce Design System (YDS) is the single source of truth for our product teams. It bridges the gap between design and development, ensuring that we build consistent, accessible, and high-quality experiences for our users.

## Why do we need this system?

Building complex products requires many hands. Without a shared language, we risk creating fragmented experiences that confuse users and slow down development. We built YDS to solve these challenges:

- **Consistency:** Users shouldn't have to relearn how to use our software every time they switch screens. YDS ensures a unified look and feel across the entire Youforce ecosystem.

- **Efficiency:** We want to spend less time debating pixel values and more time solving user problems. By providing reusable components and clear guidelines, we speed up the design-to-code workflow.

- **Scalability:** As our product suite grows, YDS ensures our UI scales gracefully, maintaining quality without accruing design debt.

## Design Principles

Our design decisions are guided by core principles that align with our voice and goals. These principles help us decide "how" to design, not just "what" to design.

- **Clarity First:** We prioritize function over form. Our interfaces (and our writing) should be direct and unambiguous, helping users complete their tasks with confidence.

- **Human & Approachable:** While our software is professional, it isn't robotic. We design with empathy, using a tone and visual language that feels supportive and welcoming.

- **Inclusive by Default:** We don't design for the "average" user; we design for everyone. Accessibility is baked into our foundations, not added as an afterthought.

## What do we provide?

YDS is more than just a sticker sheet; it is a comprehensive toolkit containing:

- **Foundations:** The visual atoms of our system: Color, Typography, Spacing, and Radius.

- **Components:** A library of rigorously tested UI elements (buttons, inputs, modals) ready for production.

- **Patterns:** Best practice combinations of components to solve common user problems.

- **Copywriting:** Guidelines on Tone of Voice to ensure we speak the same language as our users.

- **Accessibility:** Standards (including WCAG 2.2 and European Accessibility Act compliance) to ensure our work is usable by all.

## Where you can find things

We have organized the documentation to follow your workflow:

- **Getting Started:** If you are new, start here to understand how to install the libraries and set up your environment.

- **Foundations & Tokens:** Go here to look up specific hex codes, font sizes, or spacing variables.

- **Components:** The main library. Use this section to find API specs, usage guidelines, and code snippets for specific UI elements.

## How to contact us

If there are any questions or requests then you can get in to contact through slack via the channel: #yfo-product-design

## Core Design Tokens

### Colour
YDS uses a semantic token system for colors. Always use theme tokens (e.g., `var(--theme-ref-fill-primary-enabled)`) instead of primitive colors.

### Typography
- Primary font: **Open Sans**
- Secondary font: **Ubuntu**
- All text must use these font families as defined in the CSS variables

### Elevation
Box shadows and elevation levels are defined in the design system for consistent depth perception.

### Radius
Border radius values follow the design system tokens for consistent corner styling.

### Spacings
Use spacing tokens (e.g., `var(--padding-sm)`, `var(--padding-lg)`) for consistent spacing throughout the application.

### States
Interactive states (hover, pressed, focused, disabled) have dedicated color tokens for each component type.
