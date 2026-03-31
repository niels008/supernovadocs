
# Guidelines

---

## Definition

Drawers, or sliders, are panel overlays that provide access to supplementary content and actions. A drawer is a versatile component that can be permanently visible on the screen or can be opened temporarily by a user action, such as clicking a list item or a settings icon.

---

## Usage


Use a drawer component in the following situations:

- **For detailed views:** When you need to offer a more detailed view of a list item and the information doesn't fit well within an expand/collapse component. This is ideal for showing the full details of an invoice, a user's CV, or a timesheet overview.

- **For content with actions:** When you need to display information that the user can directly act upon, such as editing details, deleting an item, or adding related content.

- **For quick navigation:** When you want to offer a quick way for users to navigate between the detailed views of different items in a list (e.g., clicking through several invoices) without returning to the main list view each time.

---

### Do's

- **Do use drawers for supplementary content.** They are perfect for showing details, filters, settings, or secondary actions that are related to the main page content.

- **Do ensure the drawer is triggered by a clear user action.** A drawer should always open as a direct result of the user clicking a button, link, or list item.

- **Do provide multiple, clear ways to close it.** The user should be able to close the drawer by:

- **Do use a scrim or overlay.** Dimming the background content focuses the user's attention on the drawer and indicates that the page behind it is inactive.

- **Do make the content scrollable.** If the content inside the drawer is longer than the viewport, ensure the body of the drawer scrolls vertically while the header remains fixed.

- **Do keep the title short and descriptive.** The title should immediately tell the user what the drawer contains.

- **Do consider accessibility.** Ensure the drawer traps focus, meaning a user can't accidentally tab to elements on the page behind it while it's open.

---

### Don'ts

- **Don't open a drawer without user interaction.** It should never appear automatically or take the user by surprise.

- **Don't use a drawer for critical information or tasks.** For actions that require the user's full attention and a direct response (like a confirmation dialog), use a modal instead.

- **Don't stack drawers.** Opening a drawer from within another drawer creates a confusing user experience. If a workflow is that complex, it likely needs its own page.

- **Don't use it for primary navigation.** The main navigation of your site should be consistently visible, not hidden away in a drawer (the exception being the common "hamburger menu" pattern on mobile devices).

- **Don't overload it with content.** A drawer is not a replacement for a full page. If it contains too many complex tasks or an excessive amount of information, that content should probably live on its own dedicated page.

- **Don't make it too wide.** A drawer should feel like a supplementary panel, not a page takeover. On desktop, it typically shouldn't cover more than one&hyphen;third to one&hyphen;half of the screen.

---

## Behavior

### Interaction

- **Trigger:** A drawer should never appear unexpectedly. It must always be opened by a direct user action, like a click or tap.

- **Exclusivity:** Only one drawer can be open on a page at a time. If a user action triggers a new drawer, the currently open one must close.

- **Layering:** The drawer appears on a layer above all other page content. The content behind the drawer should be covered by a scrim (a semi&hyphen;transparent overlay) to indicate it is inactive.

- **Scrolling:** When content inside the drawer overflows its available height, the drawer's body must scroll vertically. The header and any footers should remain fixed. The underlying page content should not be scrollable while the drawer is open.

### Animation

- **Opening:** When a drawer opens, it should use a smooth `ease&hyphen;in` animation to slide into view.

- **Closing:** When a drawer closes, it should use a smooth `ease&hyphen;out` animation to slide out of view.

### Closing Methods


A user can close the drawer in multiple ways:

- Clicking the **close icon** (`X`) in the drawer's header.

- Pressing the `Esc`** key** on their keyboard.

- Clicking on the **scrim** area outside of the drawer.

- Opening another item that uses a drawer.

---

## UI Guidelines


### Title

- **Heading:** The title should be an `<h2>` heading element for proper document structure.

- **Brevity:** Keep the title brief and on a single line. Use a sentence fragment rather than a full sentence where possible.

- **Punctuation:** Avoid ending the title with punctuation like periods or commas. A period should only be used if the title is a complete sentence.

### Content

- **Focus:** The content should be supplementary to the main page. Avoid placing critical tasks or workflows that are central to the user's journey inside a drawer.

- **Layout:** The drawer should have a fixed header containing the title and close button, with a flexible content area below it that can scroll if needed.

---

## Accessibility 

- **Focus Management:**

- **Keyboard Navigation:** The drawer must be closable using the `Esc` key.

- **Screen Reader Support:**

---

## Web Specific

- **Responsive Design:** On smaller screens (mobile), the drawer should typically cover the full width of the viewport to maximize space. On larger screens (desktop), it should cover only a portion of the screen (e.g., 30&hyphen;50%), appearing from the left or right side.

- **Body Scroll Lock:** When the drawer is open, the `<body>` tag of the page should have `overflow: hidden` applied to prevent the background content from scrolling.

---

- Clicking a prominent close icon (`X`).

- Pressing the `Esc` key.

- Clicking on the overlay (scrim) outside the drawer.

- When the drawer opens, keyboard focus must move to and be contained within the drawer.

- Users should be able to navigate through all interactive elements inside the drawer using the `Tab` key, but not to the content behind it (focus trap).

- When the drawer closes, focus must return to the element that originally triggered it.

- Use `role="dialog"` or `role="complementary"` on the drawer container.

- Use `aria&hyphen;modal="true"` to indicate that the content behind the drawer is inaccessible.

- Use `aria&hyphen;labelledby` to connect the drawer container with its title.

- The close button should have an accessible name, such as `aria&hyphen;label="Close"`.