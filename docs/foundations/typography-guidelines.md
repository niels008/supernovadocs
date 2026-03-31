# Typography Guidelines - Youforce Design System

## Font Families

YDS supports two primary typefaces:

### 1. Open Sans (Primary Content Font)
Open Sans is used for body text, headings, and most UI elements. It comes in three weights and is optimized for legibility across web and mobile interfaces.

**Usage:**
- Body text
- Headings
- UI labels and controls
- General content

**Weights available:**
- Regular (400)
- Medium (500)
- Bold (700)

**CSS Variable:** `font-family: 'Open Sans', sans-serif;`

### 2. Inter (Numerical & Monospace Font)
Inter is used specifically for numerical values and data that requires character distinction, such as:
- Passwords
- Email addresses
- IBAN numbers
- License numbers
- Numerical data displays

**Features:**
- Double-storey 'a' for better character distinction
- Monospace uppercase/lining for numerical values
- Improved legibility on computer screens
- Better distinction between similar characters (0 vs O)

**CSS Variable:** `font-family: 'Inter', sans-serif;`

## Font Size Options

### Fixed Font Sizes
Use **font-size-fixed** tokens for static font sizes that remain unchanged regardless of viewport width.

### Fluid Font Sizes
Use **font-size-fluid** tokens for responsive typography that scales based on device and screen size.

## Typography Scale (Desktop)

| Style Name | Font Family | Size | Line Height | Weight |
|------------|-------------|------|-------------|--------|
| heading-xl | Open Sans | 29px | 39px (Auto) | Regular |
| heading-lg | Open Sans | 23px | 23px (Auto) | Regular |
| heading-md | Open Sans | 15px | 18.4px (Auto) | Regular |
| heading-sm | Open Sans | 14px | 16.1px (Auto) | Regular |
| body-sm | Open Sans | 14px | 15.1px (Auto) | Regular |
| body-sm-link | Open Sans | 14px | 15.1px (Auto) | Regular |
| body-xs | Open Sans | 13px | 17.7px (Auto) | Regular |

### Medium Weight Variants
| Style Name | Font Family | Size | Line Height | Weight |
|------------|-------------|------|-------------|--------|
| heading-xl | Open Sans | 29px | 23px (Auto) | Medium |
| heading-md | Open Sans | 15px | 18.4px (Auto) | Medium |
| heading-sm | Open Sans | 14px | 16.1px (Auto) | Medium |
| body-sm | Open Sans | 14px | 15.1px (Auto) | Medium |

### Bold Weight Variants
| Style Name | Font Family | Size | Line Height | Weight |
|------------|-------------|------|-------------|--------|
| body-sm | Open Sans | 14px | 15.1px (Auto) | Bold |
| body-sm | Open Sans | 13px | 15.1px (Auto) | Bold |

## Implementation in Code

### Using Open Sans (Default for all UI text)
```css
.text-content {
  font-family: 'Open Sans', sans-serif;
  font-size: 14px;
  font-weight: 400; /* Regular */
}

.text-heading {
  font-family: 'Open Sans', sans-serif;
  font-size: 23px;
  font-weight: 500; /* Medium */
}
```

### Using Inter (For numerical data)
```css
.numerical-value {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-variant-numeric: tabular-nums; /* Enables monospace numbers */
}

.password-field {
  font-family: 'Inter', sans-serif;
}
```

### React/JSX Implementation
```tsx
// For body text and UI elements
<div className="font-['Open_Sans'] text-[14px] font-normal">
  Regular content text
</div>

// For headings
<h2 className="font-['Open_Sans'] text-[23px] font-medium">
  Section Heading
</h2>

// For numerical data
<span className="font-['Inter'] text-[14px]">
  AB12-CD34-EF56
</span>
```

## Best Practices

### DO:
✅ Use Open Sans for all UI text, labels, and content
✅ Use Inter for numerical values, passwords, and data requiring character distinction
✅ Always specify font-family in your components using CSS variables
✅ Use appropriate font weights for hierarchy (Regular for body, Medium/Bold for emphasis)
✅ Ensure fonts are properly loaded before rendering text

### DON'T:
❌ Never use system fonts or fallback fonts for primary content
❌ Don't use custom fonts outside of Open Sans and Inter
❌ Avoid using font-size classes (like text-2xl) - use the specified pixel values
❌ Don't use font-weight classes (like font-bold) without checking against the design system weights

## Accessibility Considerations

- Maintain minimum font size of 14px for body text
- Ensure sufficient contrast ratios between text and background
- Use appropriate line-height for readability
- Test with screen readers and browser zoom levels
- Consider users who may increase base font size in browser settings

## Custom Font Configuration

If you need to use different fonts, update these tokens:
- `font-family-primary` → Ubuntu (currently used for special headings)
- `font-family-secondary` → Open Sans (main content font)
- `font-family-tertiary` → Inter (numerical data)

**Important:** Verify that font-weight features work correctly with any custom typography choices.
