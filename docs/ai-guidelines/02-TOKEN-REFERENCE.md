# 02 - TOKEN REFERENCE
**Complete CSS Variable Reference - All 70+ Tokens**

---

## Text Colors (10 Tokens)

| Token | Value | Use Case |
|-------|-------|----------|
| `--theme-ref-text-default` | `#252626` | Primary text color for all body text, headings, labels |
| `--theme-ref-text-inverse` | `#ffffff` | White text on dark backgrounds (buttons, headers) |
| `--theme-ref-text-secondary` | `#8a8a8a` | Muted text, placeholders, helper text, secondary info |
| `--theme-ref-text-emphasis` | `#2d7048` | Emphasized text, primary green highlights |
| `--theme-ref-text-links` | `#116fae` | Legacy link color (prefer `text-link`) |
| `--theme-ref-text-disabled` | `#c0c0c0` | Disabled text state |
| `--theme-ref-text-brand-primary` | `#116fae` | Brand blue text for brand elements, logos |
| `--theme-ref-text-warning-strong` | `#D17D00` | Warning/alert text |
| `--theme-ref-text-link` | `#007aca` | Link text default state |
| `--theme-ref-text-link-hover` | `#0087E0` | Link text hover state |

### Usage Examples:
```tsx
{/* Primary text */}
<p className="text-[var(--theme-ref-text-default)]">Body text</p>

{/* Secondary/muted text */}
<span className="text-[var(--theme-ref-text-secondary)]">Helper text</span>

{/* Emphasized text */}
<strong className="text-[var(--theme-ref-text-emphasis)]">Important</strong>

{/* Links */}
<a className="text-[var(--theme-ref-text-link)] hover:text-[var(--theme-ref-text-link-hover)]">Link</a>

{/* White text on dark bg */}
<span className="text-[var(--theme-ref-text-inverse)]">White text</span>
```

---

## Fill/Background Colors (10 Tokens)

| Token | Value | Use Case |
|-------|-------|----------|
| `--theme-ref-fill-default-enabled` | `#ffffff` | Default white background for cards, inputs, modals |
| `--theme-ref-fill-default-muted` | `#f7f7f7` | Light grey background for page backgrounds, disabled states |
| `--theme-ref-fill-default-hover` | `#d2eafa` | Light blue hover state for interactive elements |
| `--theme-ref-fill-primary-enabled` | `#2d7048` | Primary green background (primary buttons, emphasis) |
| `--theme-ref-fill-primary-hover` | `#28633f` | Primary green hover state |
| `--theme-ref-fill-brand-primary` | `#116fae` | Brand blue background (headers, primary brand elements) |
| `--theme-ref-fill-brand-secondary` | `#0d5788` | Brand blue darker variant |
| `--theme-ref-fill-warning-strong` | `#D17D00` | Warning/alert background |
| `--theme-ref-fill-warning-moderate` | `#C26800` | Warning/alert lighter background |
| `--theme-ref-fill-overlay` | `rgba(37, 38, 38, 0.5)` | Modal overlay/backdrop |

### Usage Examples:
```tsx
{/* White background */}
<div className="bg-[var(--theme-ref-fill-default-enabled)]">Card</div>

{/* Light grey background */}
<div className="bg-[var(--theme-ref-fill-default-muted)]">Page</div>

{/* Hover state */}
<div className="hover:bg-[var(--theme-ref-fill-default-hover)]">Hoverable</div>

{/* Primary green */}
<button className="bg-[var(--theme-ref-fill-primary-enabled)]">Primary</button>

{/* Brand blue */}
<header className="bg-[var(--theme-ref-fill-brand-primary)]">Header</header>

{/* Modal overlay */}
<div className="bg-[var(--theme-ref-fill-overlay)]">Overlay</div>
```

---

## Border Colors (7 Tokens)

| Token | Value | Use Case |
|-------|-------|----------|
| `--theme-ref-border-default-enabled` | `#dadada` | Default border color |
| `--theme-ref-border-default-hover` | `#1482cc` | Border hover state (blue) |
| `--theme-ref-border-moderate` | `#dadada` | Standard border for cards, inputs, containers |
| `--theme-ref-border-strong` | `#c0c0c0` | Stronger/darker border |
| `--theme-ref-border-focused` | `#1482cc` | **FOCUS STATE BORDER** (blue) - MANDATORY for all interactive elements |
| `--theme-ref-border-weak` | `#f7f7f7` | Weak/subtle border |
| `--theme-ref-border-primary-enabled` | `#2d7048` | Primary green border |

### Usage Examples:
```tsx
{/* Standard border */}
<div className="border border-[var(--theme-ref-border-moderate)]">Card</div>

{/* Interactive element with states */}
<input className="
  border border-[var(--theme-ref-border-moderate)]
  hover:border-[var(--theme-ref-border-default-hover)]
  focus:border-[var(--theme-ref-border-focused)]
" />

{/* Strong border */}
<div className="border-2 border-[var(--theme-ref-border-strong)]">Emphasized</div>

{/* Primary green border */}
<button className="border-2 border-[var(--theme-ref-border-primary-enabled)]">Secondary</button>
```

---

## Button Tokens - Primary (12 Tokens)

| Token | Value | Use Case |
|-------|-------|----------|
| `--theme-button-confirmatory-primary-surface-enabled` | `#2d7048` | Primary button background default |
| `--theme-button-confirmatory-primary-surface-hover` | `#28633f` | Primary button background hover |
| `--theme-button-confirmatory-primary-surface-focused` | `#2d7048` | Primary button background focused |
| `--theme-button-confirmatory-primary-surface-pressed` | `#254934` | Primary button background pressed/active |
| `--theme-button-confirmatory-primary-surface-disabled` | `#ffffff` | Primary button background disabled |
| `--theme-button-confirmatory-primary-border-enabled` | `#2d7048` | Primary button border default |
| `--theme-button-confirmatory-primary-border-hover` | `#28633f` | Primary button border hover |
| `--theme-button-confirmatory-primary-border-focused` | `#1482cc` | Primary button border focused (blue ring) |
| `--theme-button-confirmatory-primary-border-pressed` | `#254934` | Primary button border pressed |
| `--theme-button-confirmatory-primary-border-disabled` | `#c0c0c0` | Primary button border disabled |
| `--theme-button-confirmatory-primary-text-default` | `#ffffff` | Primary button text color |
| `--theme-button-confirmatory-primary-text-disabled` | `#8a8a8a` | Primary button text disabled |

### Usage Example:
```tsx
<button className="
  bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
  hover:bg-[var(--theme-button-confirmatory-primary-surface-hover)]
  active:bg-[var(--theme-button-confirmatory-primary-surface-pressed)]
  text-[var(--theme-button-confirmatory-primary-text-default)]
  border border-[var(--theme-button-confirmatory-primary-border-enabled)]
  focus:border-[var(--theme-button-confirmatory-primary-border-focused)]
  disabled:bg-[var(--theme-button-confirmatory-primary-surface-disabled)]
  disabled:text-[var(--theme-button-confirmatory-primary-text-disabled)]
">
  Primary Button
</button>
```

---

## Button Tokens - Default/Secondary (7 Tokens)

| Token | Value | Use Case |
|-------|-------|----------|
| `--theme-button-confirmatory-default-surface-enabled` | `#ffffff` | Default button background |
| `--theme-button-confirmatory-default-surface-hover` | `#d2eafa` | Default button background hover |
| `--theme-button-confirmatory-default-surface-pressed` | `#dadada` | Default button background pressed |
| `--theme-button-confirmatory-default-border-enabled` | `#8a8a8a` | Default button border |
| `--theme-button-confirmatory-default-border-hover` | `#1482cc` | Default button border hover |
| `--theme-button-confirmatory-default-border-focused` | `#1482cc` | Default button border focused |
| `--theme-button-confirmatory-default-text-default` | `#252626` | Default button text |

### Usage Example:
```tsx
<button className="
  bg-[var(--theme-button-confirmatory-default-surface-enabled)]
  hover:bg-[var(--theme-button-confirmatory-default-surface-hover)]
  active:bg-[var(--theme-button-confirmatory-default-surface-pressed)]
  text-[var(--theme-button-confirmatory-default-text-default)]
  border border-[var(--theme-button-confirmatory-default-border-enabled)]
  hover:border-[var(--theme-button-confirmatory-default-border-hover)]
  focus:border-[var(--theme-button-confirmatory-default-border-focused)]
">
  Default Button
</button>
```

---

## Button Tokens - Destructive (8 Tokens)

| Token | Value | Use Case |
|-------|-------|----------|
| `--theme-button-destructive-primary-surface-enabled` | `#cc334c` | Destructive button background |
| `--theme-button-destructive-primary-surface-hover` | `#b22f43` | Destructive button background hover |
| `--theme-button-destructive-primary-surface-pressed` | `#801f30` | Destructive button background pressed |
| `--theme-button-destructive-primary-border-enabled` | `#cc334c` | Destructive button border |
| `--theme-button-destructive-primary-border-hover` | `#c4314a` | Destructive button border hover |
| `--theme-button-destructive-primary-border-focused` | `#1482cc` | Destructive button border focused |
| `--theme-button-destructive-primary-text-default` | `#ffffff` | Destructive button text |

### Usage Example:
```tsx
<button className="
  bg-[var(--theme-button-destructive-primary-surface-enabled)]
  hover:bg-[var(--theme-button-destructive-primary-surface-hover)]
  active:bg-[var(--theme-button-destructive-primary-surface-pressed)]
  text-[var(--theme-button-destructive-primary-text-default)]
  border border-[var(--theme-button-destructive-primary-border-enabled)]
  focus:border-[var(--theme-button-destructive-primary-border-focused)]
">
  Delete
</button>
```

---

## Spacing Tokens (11 Tokens)

| Token | Value | Common Use |
|-------|-------|------------|
| `--padding-xs` | `4px` | Minimal spacing, tight layouts |
| `--padding-sm` | `8px` | Small spacing, button icon gaps |
| `--padding-md` | `12px` | Medium spacing, input padding |
| `--padding-lg` | `16px` | **Standard spacing** (MOST COMMON) |
| `--padding-xl` | `24px` | Large spacing, card padding |
| `--padding-2xl` | `32px` | Extra large spacing, modal padding |
| `--padding-3xl` | `48px` | Maximum spacing, section padding |
| `--gap-xs` | `4px` | Minimal gap |
| `--gap-sm` | `8px` | Small gap |
| `--gap-md` | `12px` | **Standard gap** (MOST COMMON) |
| `--gap-lg` | `16px` | Large gap |
| `--gap-xl` | `24px` | Extra large gap |

### Usage Examples:
```tsx
{/* Padding */}
<div className="p-[var(--padding-lg)]">Standard padding</div>
<div className="px-[var(--padding-xl)] py-[var(--padding-md)]">Mixed padding</div>

{/* Gap */}
<div className="flex gap-[var(--gap-md)]">Standard gap</div>
<div className="flex flex-col gap-[var(--gap-lg)]">Large gap</div>
```

---

## Sizing Tokens (3 Tokens)

| Token | Value | Use Case |
|-------|-------|----------|
| `--dimension-small` | `32px` | **Default button/input height** |
| `--dimension-medium` | `40px` | Medium button/input height |
| `--dimension-large` | `48px` | Large button/input height |

### Usage Examples:
```tsx
{/* Small (DEFAULT) */}
<button className="h-[var(--dimension-small)]">Button</button>
<input className="h-[var(--dimension-small)]" />

{/* Large */}
<button className="h-[var(--dimension-large)]">Large Button</button>
```

---

## Border Radius Tokens (4 Tokens)

| Token | Value | Use Case |
|-------|-------|----------|
| `--radius-button` | `8px` | Buttons, small interactive elements |
| `--radius-card` | `12px` | Cards, containers |
| `--radius-input` | `8px` | Input fields, form elements |
| `--radius-modal` | `16px` | Modals, dialogs, sheets |

### Usage Examples:
```tsx
<button className="rounded-[var(--radius-button)]">Button</button>
<div className="rounded-[var(--radius-card)]">Card</div>
<input className="rounded-[var(--radius-input)]" />
<div className="rounded-[var(--radius-modal)]">Modal</div>
```

---

## Token Selection Guide

### For Text:
| Scenario | Token |
|----------|-------|
| Primary body text | `--theme-ref-text-default` |
| Secondary/helper text | `--theme-ref-text-secondary` |
| Link text | `--theme-ref-text-link` |
| White text on dark bg | `--theme-ref-text-inverse` |
| Emphasized text | `--theme-ref-text-emphasis` |
| Disabled text | `--theme-ref-text-disabled` |

### For Backgrounds:
| Scenario | Token |
|----------|-------|
| White surface | `--theme-ref-fill-default-enabled` |
| Light grey page bg | `--theme-ref-fill-default-muted` |
| Hover state | `--theme-ref-fill-default-hover` |
| Primary action | `--theme-ref-fill-primary-enabled` |
| Brand element | `--theme-ref-fill-brand-primary` |
| Modal overlay | `--theme-ref-fill-overlay` |

### For Borders:
| Scenario | Token |
|----------|-------|
| Standard border | `--theme-ref-border-moderate` |
| Hover border | `--theme-ref-border-default-hover` |
| **Focus border** | `--theme-ref-border-focused` |
| Strong border | `--theme-ref-border-strong` |
| Primary border | `--theme-ref-border-primary-enabled` |

### For Buttons:
| Button Type | Use Tokens |
|-------------|------------|
| Primary (green) | `--theme-button-confirmatory-primary-*` |
| Secondary/Default | `--theme-button-confirmatory-default-*` |
| Destructive (red) | `--theme-button-destructive-primary-*` |
| Tertiary (text only) | Use ref tokens with `bg-transparent` |

---

## Quick Copy-Paste Patterns

### Standard Text:
```tsx
className="text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-default)]"
```

### Secondary Text:
```tsx
className="text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-secondary)]"
```

### Heading:
```tsx
className="text-[20px] font-['Open_Sans'] font-bold text-[var(--theme-ref-text-default)]"
```

### White Background:
```tsx
className="bg-[var(--theme-ref-fill-default-enabled)]"
```

### Standard Border:
```tsx
className="border border-[var(--theme-ref-border-moderate)]"
```

### Focus Ring (MANDATORY):
```tsx
className="
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
  focus:outline-none
"
```

### Standard Padding:
```tsx
className="p-[var(--padding-lg)]"
```

### Standard Gap:
```tsx
className="gap-[var(--gap-md)]"
```

### Button Height (default):
```tsx
className="h-[var(--dimension-small)]"
```

### Button Radius:
```tsx
className="rounded-[var(--radius-button)]"
```

---

**Use this document as a lookup reference when implementing components. All 70+ tokens are documented here.**
