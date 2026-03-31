# Modal Component Guidelines - Youforce Design System

## Definition

A **modal** (or dialog) is a window that overlays the primary page content to reveal critical information or request a user response. It temporarily disables the main content, requiring the user to interact with the modal before they can return to the application's main view. 💬

---

## When to Use Modals

### ✅ DO Use Modals:

1. **For single, focused tasks**: Use a modal when the user needs to complete a self-contained task without losing the context of the main page.

2. **To reveal critical information**: Display important system messages or information that the user must acknowledge.

3. **To require a user response**: Use when the system needs a decision from the user to proceed.

4. **To confirm destructive actions**: A modal is essential for confirming actions that are non-revertible, such as "Delete item" or "Permanently remove user."

### ❌ DON'T Use Modals:

1. **If content can be displayed inline**: For supplementary information that doesn't need to block the user, use non-modal elements like **popovers**, **accordions**, or **drawers**.

2. **For brief, auto-expiring feedback**: For simple success confirmations, use a **toast** instead.

3. **For large amounts of content**: If the content is complex or long, take the user to a **dedicated page** to provide the necessary space.

4. **If a non-blocking alternative exists**: Consider non-modal dialogs or "undo" patterns that allow the user to continue their task without interruption.

---

## Behavior

### Layering and Focus
- A modal opens on top of all other content with a semi-transparent backdrop
- Keyboard focus is **trapped** within the modal while it is open
- Modal is always centered horizontally
- Scales down responsively on narrower viewports

### Initial Focus
When a modal opens, focus should be placed on the **modal title** to provide immediate context for screen reader users.

### Dismissal Methods
A modal can be dismissed in multiple ways:
- Clicking the **Close icon (X)** in the header
- Clicking a **Cancel** or other dismissive action button
- Pressing the **Esc** key
- (Optional) Clicking outside the modal on the backdrop

### Focus Return
When the modal is dismissed, focus must return to the element that originally triggered it.

---

## Animation Specifications

### Modal Transition (Slide Up/Down)
The panel should slide into view with:
- `animation-duration: 0.2s`
- `animation-timing-function: cubic-bezier(0.4, 0.0, 0.2, 1)`
- **Note**: Incoming dialogs should only start their transition after the previous dialog is completely out of the viewport

### Backdrop Overlay
The background overlay should fade in smoothly:
- Animates from `rgba(37, 38, 38, 0.0)` to `rgba(37, 38, 38, 0.5)`
- `animation-duration: 0.2s`
- `animation-timing-function: linear`

---

## UI Structure

### 1. Header
- Contains a short, descriptive **Title** (either a question or a phrase)
- Includes the **Close icon (X)**
- Should use Open Sans font family
- Title should be concise and clearly describe the modal's purpose

### 2. Body
- The content should be clear, concise, and unambiguous
- Explain what you are asking the user to do in a straightforward tone
- Use Open Sans for all body text
- Content should be scannable and easy to understand

### 3. Footer (Action Bar)
- Contains the action buttons
- **No fewer than 1 and no more than 3 actions**
- Action labels must be specific and clearly state what will happen (e.g., use "Delete Post" instead of "OK")
- Primary action button should use confirmatory styling
- Cancel/dismiss actions should use default button styling

### 4. Backdrop
- Semi-transparent overlay that covers the page content
- Indicates that the background is inactive
- Use: `background-color: var(--theme-ref-fill-overlay)`

---

## Styling with YDS Tokens

```tsx
// Modal Container
<div className="bg-[var(--theme-ref-fill-default-enabled)] rounded-[var(--radius-modal)] border border-[var(--theme-ref-border-moderate)] shadow-xl">
  
  {/* Header */}
  <div className="px-8 pt-8 pb-6 border-b border-[var(--theme-ref-border-moderate)]">
    <h2 className="text-lg font-['Open_Sans'] font-semibold text-[var(--theme-ref-text-default)]">
      Modal Title
    </h2>
  </div>

  {/* Body */}
  <div className="px-8 py-6">
    <p className="text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-default)]">
      Modal content goes here...
    </p>
  </div>

  {/* Footer */}
  <div className="px-8 pb-8 flex justify-end gap-3">
    <Button variant="default" size="small">Cancel</Button>
    <Button variant="primary" size="small">Confirm</Button>
  </div>
</div>
```

---

## Accessibility Requirements

### ARIA Attributes
The following attributes are critical for an accessible modal:

1. **role="dialog"** on the modal container
2. **aria-modal="true"** to indicate that content outside the dialog is inert
3. **aria-labelledby="ID_of_modal_title"** on the modal container to associate it with its title

### Label Association
- The modal must be labeled using `aria-labelledby` (pointing to the ID of the modal title) or `aria-label` (if no visible title is present)

### Focus Management
- **Initial Focus**: Place focus on the modal title (`<h2 tabindex="-1">`) and reference it with `aria-labelledby`
- **Focus Trapping**: While the modal is open, users must not be able to interact with or Tab to any content behind it
- **Focus Return**: When dismissed, return focus to the triggering element

### Keyboard Navigation
- **Esc key**: Should close the modal
- **Tab key**: Should cycle through focusable elements within the modal only
- **Shift + Tab**: Should move focus backwards within the modal

### Screen Reader Support
- Modal title should be announced when the modal opens
- All interactive elements must have proper labels
- Error messages or important content should be announced

---

## Web-Specific Implementation

### Preventing Background Scroll
When a modal is open, the `<body>` of the page should have `overflow: hidden` applied to prevent the user from scrolling the underlying content.

```css
body.modal-open {
  overflow: hidden;
}
```

### Responsive Design
- The modal's height is determined by its content
- On mobile devices or smaller viewports, if the content exceeds the screen height, the modal's body should become scrollable while the header and footer remain fixed
- Maximum width should be appropriate for the viewport (e.g., `max-width: 600px` for standard modals)

---

## Developer Implementation Notes

### Animation Performance
For smoother animations, use the CSS `translate3d()` function for the panel transitions:

```css
.modal-enter {
  transform: translate3d(0, 100%, 0);
  opacity: 0;
}

.modal-enter-active {
  transform: translate3d(0, 0, 0);
  opacity: 1;
  transition: transform 0.2s cubic-bezier(0.4, 0.0, 0.2, 1), 
              opacity 0.2s cubic-bezier(0.4, 0.0, 0.2, 1);
}
```

### State Management
The visibility of the modal should be controlled by a state variable (e.g., `isOpen`). Do not rely on CSS `display` properties alone.

```tsx
const [isOpen, setIsOpen] = React.useState(false);

// Handle Esc key
React.useEffect(() => {
  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false);
    }
  };
  
  document.addEventListener('keydown', handleEscape);
  return () => document.removeEventListener('keydown', handleEscape);
}, [isOpen]);
```

### Event Handling
JavaScript is required to manage:
- Modal's open/closed state
- Handle the Esc key press for dismissal
- Manage focus trapping and return
- Prevent body scroll when modal is open

---

## Best Practices Summary

1. **Always use semantic CSS variables** from your design system
2. **Keep modals focused** - one clear purpose per modal
3. **Limit actions** - maximum 3 buttons in the footer
4. **Use specific action labels** - "Delete Post" not "OK"
5. **Implement proper focus management** - trap focus and return it correctly
6. **Ensure accessibility** - include all required ARIA attributes
7. **Test keyboard navigation** - Esc, Tab, and Shift+Tab should work correctly
8. **Prevent background interaction** - disable scrolling and clicking behind modal
9. **Use consistent styling** - follow YDS tokens for colors, spacing, and typography
10. **Consider mobile experience** - ensure modals work well on small screens

---

## Related Components

- **Drawer**: For side-panel content that doesn't need to block the entire screen
- **Toast**: For brief, auto-dismissing feedback messages
- **Popover**: For contextual information that doesn't require user action
- **Alert**: For inline important messages that don't need to interrupt workflow

---

## References

For more detailed implementation guidance, refer to:
- [WAI-ARIA Dialog (Modal) authoring practices](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [WCAG 2.2 Guidelines](../accessibility/wcag-2-2.md)
