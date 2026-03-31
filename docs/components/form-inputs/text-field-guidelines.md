# Text Field Guidelines - Youforce Design System

## Definition

A **Text Field** is a basic input control that enables users to enter and edit free-form text data. The input can be a single line for short content, such as a name, or multiple lines for longer content, like a description.

---

## When to Use

### ✅ Use Text Fields When:

1. **Unique information input**: To allow a user to input information that cannot be predicted (e.g., a name or a search query)

2. **Memorable data**: When a user needs to input memorable data that can be entered more quickly with a keyboard than by selecting from a list

### ❌ Don't Use Text Fields When:

1. **Predefined options only**: If a user can only enter an option from a predefined list. In this case, use a more constrained control like a **Dropdown**, **Select**, or **Radio button group**

---

## Best Practices

### DO:
✅ **Use clear and concise labels** to describe the expected input
✅ **Use placeholder text** for additional context or examples that disappear when the user starts typing
✅ **Display clear error messages** near the field to help users correct their input easily
✅ **Resize text fields** based on the expected length of the input
✅ **Provide feedback** - let users know if their input was accepted or rejected through clear validation states

### DON'T:
❌ Don't neglect feedback
❌ Don't use placeholder text as a replacement for labels
❌ Don't make fields unnecessarily wide or narrow
❌ Don't use text fields for selecting from predefined options

---

## Behavior

### Focus State
- On focus, users can type directly into the input
- Any existing text is highlighted and will be replaced when the user begins typing
- Focus ring should be visible using `var(--theme-ref-border-focused)`

### Keyboard Interaction
Users can navigate to, from, and within text fields using standard keyboard commands:
- **Tab**: Move to next field
- **Shift + Tab**: Move to previous field
- **Arrow keys**: Navigate within the text
- **Enter**: Submit form (if applicable)

### Text Overflow
If a user's content is unexpectedly long for a single-line input:
- The text should scroll horizontally
- The cursor should move with the text to remain visible

---

## UI Guidelines

### Sizing

#### Single-line Text Input
Use for short-form data with fixed height:
- **Mobile**: 32px height
- **Desktop**: 40px height

#### Width Sizing
- Size the input's width according to the expected content
- Add an **additional 30%** to accommodate variations
- Common widths: 
  - Short fields (zip code, age): 100-150px
  - Medium fields (name, email): 250-350px
  - Long fields (address): 400-600px
  - Full-width: 100% of container

#### Multi-line Text Area
For longer content, use a text area with:
- Minimum height of 80px (2-3 lines)
- Resizable vertically (if appropriate)
- Fixed or flexible width based on layout

### Field Order
- Place text boxes in a logical order that follows a user's expected workflow
- The most important fields should come first
- Group related fields together

---

## States

### Default State
```tsx
<input
  type="text"
  className="h-12 px-4 bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-lg text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-default)]"
/>
```

### Hover State
```tsx
<input
  className="border-[var(--theme-ref-border-default-hover)]"
/>
```

### Focus State
```tsx
<input
  className="outline-none focus:ring-2 focus:ring-[var(--theme-ref-border-focused)]"
/>
```

### Error State
```tsx
<input
  aria-invalid="true"
  aria-describedby="error-message"
  className="border-[var(--theme-ref-border-error-moderate)] focus:ring-[var(--theme-ref-border-error-moderate)]"
/>
<div id="error-message" className="text-[var(--theme-ref-text-error-moderate)] text-[12px] mt-1">
  This field is required
</div>
```

### Read-only State
Use when a component's data is visible but not editable:
- The data is still read by screen readers
- Data is submitted with a form
- Visual appearance remains similar to default state
- Add `readonly` attribute

```tsx
<input
  readonly
  className="bg-[var(--theme-ref-fill-default-muted)] cursor-not-allowed"
/>
```

### Disabled State
Use to make an input non-interactive:
- The label should also be visually disabled
- Disabled inputs are ignored by screen readers
- Not submitted with a form
- Add `disabled` attribute

```tsx
<input
  disabled
  className="bg-[var(--theme-ref-fill-default-muted)] text-[var(--theme-ref-text-disabled)] border-[var(--theme-ref-border-disabled)] cursor-not-allowed"
/>
```

---

## Field Components

### Label
Every text field **must** have a visible label:
- Use sentence-case capitalization
- Keep the text short and concise
- Do not use color as the only way to convey information
- Position above or to the left of the input

```tsx
<label 
  htmlFor="user-name"
  className="text-[12px] font-bold font-['Open_Sans'] text-[var(--theme-ref-text-secondary)] mb-2 block"
>
  Full name
</label>
```

### Placeholder Text
- Provides an optional hint or example of what to enter
- Disappears as soon as the user starts typing
- **Should not be used as a replacement for a label**
- Use lighter text color

```tsx
<input
  placeholder="e.g., John Doe"
  className="placeholder:text-[var(--theme-ref-text-secondary)] placeholder:italic"
/>
```

### Required Fields
Mark required fields with an **asterisk (*)** on the label:

```tsx
<label>
  Email address*
</label>
```

### Helper Text
Optional descriptive text below the input:

```tsx
<div className="text-[12px] font-['Open_Sans'] text-[var(--theme-ref-text-secondary)] mt-1">
  We'll never share your email with anyone else.
</div>
```

---

## Validation

### When to Validate
- Validation errors (like leaving a required field blank) should be displayed **after the user moves focus away** from the field (onBlur event)
- Real-time validation can be shown as the user types for format-specific fields (email, phone)

### Error Display
- Clearly mark the field as having an error (red border)
- Display a helpful, descriptive error message nearby
- Link the error message to the input with `aria-describedby`

```tsx
<div className="space-y-2">
  <label htmlFor="email">Email*</label>
  <input
    type="email"
    id="email"
    aria-invalid="true"
    aria-describedby="email-error"
    className="border-[var(--theme-ref-border-error-moderate)]"
  />
  <div 
    id="email-error" 
    className="text-[12px] text-[var(--theme-ref-text-error-moderate)] font-['Open_Sans']"
  >
    Enter a valid email address.
  </div>
</div>
```

---

## Accessibility Requirements

### Label Association
The most critical accessibility requirement is to programmatically associate the `<label>` with its `<input>` element:

```html
<label for="user-name">Name</label>
<input type="text" id="user-name" />
```

In React:
```tsx
<label htmlFor="user-name">Name</label>
<input type="text" id="user-name" />
```

### State Communication
- **Disabled fields**: Use `aria-disabled="true"` or the `disabled` attribute
- **Read-only fields**: Use the `readonly` attribute
- **Required fields**: Use `aria-required="true"` or the `required` attribute

### Error Feedback
When an error occurs:
- The error message must be programmatically linked to the input using `aria-describedby`
- The input should have `aria-invalid="true"`

```html
<label for="user-email">Email*</label>
<input 
  type="email" 
  id="user-email" 
  aria-invalid="true" 
  aria-describedby="email-error"
  required
/>
<div id="email-error" class="error-message">
  Enter a valid email address.
</div>
```

---

## Web-Specific Implementation

### Responsive Height
The component's height should adapt based on the viewport:
- **Mobile (< 768px)**: 32px height
- **Desktop (≥ 768px)**: 40px height

```css
.text-input {
  height: 32px;
}

@media (min-width: 768px) {
  .text-input {
    height: 40px;
  }
}
```

### Input Types
Use the appropriate `type` attribute to:
- Trigger the correct virtual keyboard on mobile devices
- Enable browser-level validation

Common types:
- `type="text"` - General text
- `type="email"` - Email addresses
- `type="password"` - Passwords
- `type="number"` - Numerical input
- `type="tel"` - Telephone numbers
- `type="url"` - URLs
- `type="search"` - Search queries

---

## Complete Implementation Example

```tsx
import React, { useState } from 'react';

interface TextFieldProps {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  helperText?: string;
  errorMessage?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  id,
  type = 'text',
  placeholder,
  required = false,
  helperText,
  errorMessage,
  value,
  onChange,
}) => {
  const [hasError, setHasError] = useState(false);

  const handleBlur = () => {
    if (required && !value) {
      setHasError(true);
    }
  };

  return (
    <div className="space-y-2">
      {/* Label */}
      <label
        htmlFor={id}
        className="text-[12px] font-bold font-['Open_Sans'] text-[var(--theme-ref-text-secondary)] block"
      >
        {label}{required && '*'}
      </label>

      {/* Input */}
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        required={required}
        aria-invalid={hasError || !!errorMessage}
        aria-describedby={
          errorMessage ? `${id}-error` : helperText ? `${id}-helper` : undefined
        }
        className={`
          w-full h-12 px-4 
          bg-[var(--theme-ref-fill-default-enabled)] 
          border rounded-lg 
          text-[14px] font-['Open_Sans'] 
          text-[var(--theme-ref-text-default)]
          placeholder:text-[var(--theme-ref-text-secondary)] 
          placeholder:italic
          outline-none
          transition-colors
          ${
            hasError || errorMessage
              ? 'border-[var(--theme-ref-border-error-moderate)] focus:ring-2 focus:ring-[var(--theme-ref-border-error-moderate)]'
              : 'border-[var(--theme-ref-border-moderate)] hover:border-[var(--theme-ref-border-default-hover)] focus:ring-2 focus:ring-[var(--theme-ref-border-focused)]'
          }
        `}
      />

      {/* Helper Text */}
      {helperText && !errorMessage && (
        <div
          id={`${id}-helper`}
          className="text-[12px] font-['Open_Sans'] text-[var(--theme-ref-text-secondary)]"
        >
          {helperText}
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div
          id={`${id}-error`}
          role="alert"
          className="text-[12px] font-['Open_Sans'] text-[var(--theme-ref-text-error-moderate)]"
        >
          {errorMessage}
        </div>
      )}
    </div>
  );
};
```

---

## Usage Example

```tsx
<TextField
  label="Email address"
  id="user-email"
  type="email"
  placeholder="john.doe@example.com"
  required
  helperText="We'll never share your email with anyone else."
/>
```

---

## Related Components

- **Search Field**: Specialized text field for search functionality
- **Text Area**: Multi-line text input for longer content
- **Password Field**: Text field with visibility toggle
- **Number Input**: Specialized for numerical data entry

---

## References

- [WCAG 2.2 - Input Purposes](../accessibility/wcag-criteria/1-3-5-identify-input-purpose.md)
- [HTML Input Types](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#input_types)
- [ARIA: textbox role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/textbox_role)
