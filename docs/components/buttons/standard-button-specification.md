# Standard Button Specification

This document contains the detailed token specifications for Youforce Design System buttons.

## Button Types

### Confirmatory Buttons
Used for positive, affirmative actions that move the user forward in their workflow.

#### Primary Button
The most prominent button style for primary actions.

**Token Group: button-confirmatory / primary**

**Colors:**
- surface-enabled: `rgb(45, 112, 72)` → `var(--theme-button-confirmatory-primary-surface-enabled)`
- surface-hover: `rgb(40, 99, 63)` → `var(--theme-button-confirmatory-primary-surface-hover)`
- surface-focused: `rgb(45, 112, 72)` → `var(--theme-button-confirmatory-primary-surface-focused)`
- surface-pressed: `rgb(37, 73, 52)` → `var(--theme-button-confirmatory-primary-surface-pressed)`
- surface-disabled: `rgb(255, 255, 255)` → `var(--theme-button-confirmatory-primary-surface-disabled)`

**Text Colors:**
- text-default: `rgb(255, 255, 255)` → `var(--theme-button-confirmatory-primary-text-default)`
- text-disabled: `rgb(138, 138, 138)` → `var(--theme-button-confirmatory-primary-text-disabled)`

**Border Colors:**
- border-enabled: `rgb(45, 112, 72)` → `var(--theme-button-confirmatory-primary-border-enabled)`
- border-hover: `rgb(40, 99, 63)` → `var(--theme-button-confirmatory-primary-border-hover)`
- border-focused: `rgb(20, 130, 204)` → `var(--theme-button-confirmatory-primary-border-focused)`
- border-pressed: `rgb(37, 73, 52)` → `var(--theme-button-confirmatory-primary-border-pressed)`
- border-disabled: `rgb(192, 192, 192)` → `var(--theme-button-confirmatory-primary-border-disabled)`

#### Default Button
Standard button for secondary actions.

**Token Group: button-confirmatory / default**

**Colors:**
- surface-enabled: `rgb(255, 255, 255)` → `var(--theme-ref-fill-default-enabled)`
- surface-hover: `rgb(210, 234, 250)` → `var(--theme-ref-fill-default-hover)`
- surface-pressed: `rgb(218, 218, 218)` → `var(--theme-ref-fill-default-pressed)`

**Text Colors:**
- text-default: `rgb(37, 38, 38)` → `var(--theme-ref-text-default)`
- text-secondary: `rgb(107, 107, 107)` → `var(--theme-ref-text-secondary)`

**Border Colors:**
- border-enabled: `rgb(138, 138, 138)` → `var(--theme-ref-border-default-enabled)`
- border-hover: `rgb(20, 130, 204)` → `var(--theme-ref-border-default-hover)`
- border-focused: `rgb(20, 130, 204)` → `var(--theme-ref-border-focused)`

### Destructive Buttons
Used for dangerous or irreversible actions that require extra user attention.

#### Destructive Primary Button

**Token Group: button-destructive / primary**

**Colors:**
- surface-enabled: `rgb(204, 51, 76)` → `var(--theme-button-destructive-primary-surface-enabled)`
- surface-hover: `rgb(178, 47, 67)` → `var(--theme-button-destructive-primary-surface-hover)`
- surface-pressed: `rgb(128, 31, 48)` → `var(--theme-button-destructive-primary-surface-pressed)`

**Text Colors:**
- text-default: `rgb(255, 255, 255)` → `var(--theme-button-destructive-primary-text-default)`

## Sizing

### Small (Type Primary Size Small)
- Height: `var(--dimension-small)` (32px)
- Padding horizontal: `var(--padding-lg)`
- Gap: `var(--padding-sm)`
- Font size: 14px
- Font family: 'Open Sans'
- Border radius: `var(--radius-button)`

### Large
- Height: `var(--dimension-large)` (40px)
- Padding horizontal: `var(--padding-lg)`
- Gap: `var(--padding-sm)`
- Font size: 14px
- Font family: 'Open Sans'
- Border radius: `var(--radius-button)`

## Usage in Code

Always use CSS variables instead of hardcoded values:

```css
.button-primary {
  background-color: var(--theme-button-confirmatory-primary-surface-enabled);
  color: var(--theme-button-confirmatory-primary-text-default);
  border: 1px solid var(--theme-button-confirmatory-primary-border-enabled);
  height: var(--dimension-small);
  padding: 0 var(--padding-lg);
  border-radius: var(--radius-button);
  font-family: 'Open Sans';
  font-size: 14px;
}

.button-primary:hover {
  background-color: var(--theme-button-confirmatory-primary-surface-hover);
  border-color: var(--theme-button-confirmatory-primary-border-hover);
}
```

## Best Practices

1. **Always use semantic tokens** from the Themes collection, never use Global/Core primitive tokens directly
2. **Use the correct button type** for the action - confirmatory for positive actions, destructive for dangerous actions
3. **Maintain consistent sizing** - use `size="small"` for most UI buttons
4. **Provide proper states** - ensure hover, focus, pressed, and disabled states are implemented
5. **Font family compliance** - Only use Open Sans or Ubuntu as specified in the design system
