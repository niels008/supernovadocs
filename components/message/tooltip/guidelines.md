
# Guidelines

---

## Definition

A **tooltip** is a small, non&hyphen;interactive pop&hyphen;up that displays brief, supplementary information for a UI element. It appears automatically after a short delay when a user hovers over or focuses on its associated element. Tooltips are intended to provide contextual hints for controls or tools, such as clarifying an icon's function. 💡

---

## Usage

Tooltips should be used with caution and are often best avoided in favor of clearer, more persistent design patterns. They should be applied consistently throughout the application.


### Dos and Don'ts

- **Use clear and concise language:** Keep the text brief and straight to the point, with no more than 1&hyphen;2 sentences.

- **Avoid using tooltips for vital information:** Never place information that is essential for completing a task inside a tooltip (e.g., password requirements).

- **Avoid repetitive or obvious information:** Do not create tooltips for obvious button functions (e.g., a "Login" button with a tooltip that says "This button logs you in"). A tooltip should only add value, not state the obvious.

---

## Behavior and UI Guidelines

### 
Behavior

- **Trigger:** A tooltip appears automatically when its owning element receives mouse **hover** or keyboard **focus**.

- **Delay:** To prevent them from being intrusive, the tooltip should appear after a **delay of about 2 seconds**.

- **Dismissal:** The tooltip disappears automatically when:

- **Interaction:** A tooltip is not interactive and cannot receive focus itself.

### UI Guidelines

- **Positioning:** Position tooltips strategically (typically above or below the element) to provide context without obstructing the user's view of important UI elements.

- **Brevity:** The content must be short and to the point.

---

## Accessibility


**Disclaimer:** Creating universally successful tooltips is extremely difficult. The WAI&hyphen;ARIA guidance is not perfectly clear, and screen reader implementation varies significantly. Thorough testing is mandatory.

- **Triggering:** The tooltip must be triggered by both **hover** and **focus** to be accessible to keyboard&hyphen;only users.

- **ARIA Role:** The tooltip element itself should have `role="tooltip"`.

- **Association:** The element that triggers the tooltip must reference it using `aria&hyphen;describedby`, which should point to the unique `id` of the tooltip element.

- **Accessible Name:** The accessible name should come directly from the tooltip's text content.

---

## Web Specific

- The tooltip's visibility is controlled dynamically via JavaScript, triggered by `mouseenter`/`focus` and `mouseleave`/`blur` events on the owning element.

- CSS is used for positioning the tooltip relative to its trigger element.

---

## Developer Notes

- `aria&hyphen;describedby`** is Critical:** The most important accessibility feature is linking the trigger element to the tooltip with `aria&hyphen;describedby`. This attribute must be on the **trigger**, not the tooltip.

- **Mandatory Testing:** Due to inconsistent browser and screen reader support, you must test your tooltip implementation across multiple combinations (e.g., NVDA with Firefox, VoiceOver with Safari).

- **Keyboard Support:** Ensure the tooltip can be triggered and dismissed using only a keyboard. The `Escape` key dismissal is a required part of this functionality.

- The mouse is moved off the owning element and the tooltip.

- Focus is moved away from the owning element.

- The `Escape` key is pressed.