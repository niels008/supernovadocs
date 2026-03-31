
# Guidelines

---

A **Segmented Control** is a set of 2&hyphen;5 options (segments) grouped into a single, horizontal bar. It's a single&hyphen;select component that allows users to instantly switch between different views or data subsets, such as a "List" and "Grid" view.
Think of it as a set of tabs used for filtering or changing the view of content *within* a page, rather than for site&hyphen;wide navigation.

---

## Usage

Use a segmented control to offer a small, finite set of mutually exclusive options that instantly change the content below.


### Do's and Don'ts

- **Use clear and distinct options.** Labels should be short (often a single noun) and unambiguous.

- **Limit the number of segments.** A segmented control works best with 2&hyphen;5 options. For more than 5, consider using a Dropdown or Tabs.

- **Place an informative icon** to the left of the text label (optional).

- **Change content dynamically.** The content below should update instantly when the user switches segments.

- **Avoid segmented controls for multiple selections.** This component is strictly for single&hyphen;select only. If you need multi&hyphen;select, use Checkboxes.

- **Don't use it for navigation.** For primary page navigation, use Tabs or the Main Navigation.

- **Don't use it for actions.** A segment should change a view, not submit a form. Use a Button for actions.

---

## Behavior and UI Guidelines

### Behavior

- **Single Selection:** Only one segment can be active at a time.

- **Default Selection:** A segmented control must always have one option selected by default (usually the first option).

- **Instant Change:** Clicking a new segment immediately updates the view or content. There is no "Apply" button.

- **States:** Each segment must have clear visual states for `Enabled`, `Hover`, `Focused`, and `Active/Selected`.

### UI Guidelines

- **Labels:** Use short, concise nouns (e.g., "All," "Pending," "Complete") or icon&hyphen;only labels if the icons are universally understood (e..g, List, Grid).

- **Container:** All segments are visually contained in a single bar, often with a shared border or background, to show they are part of a single group.

- **Consistency:** The width of the segments can be equal, or they can be sized based on their label length. Choose one style and use it consistently.

---

## Accessibility

A segmented control must be implemented as a `tablist` to be accessible.

- **Keyboard Interaction:**

- **ARIA Roles & Attributes:**

---

## Web Specific

- **Mobile:** On mobile, ensure the tap targets for each segment are large enough to be easily pressed without error.

- **Overflow:** If the segments don't fit on a small screen, do not wrap them to a new line. Instead, the segmented control should scroll horizontally, or you should switch to a Dropdown component.

---

## Developer Notes

- **Implementation:** The most accessible way to build this is with a list of `<button>` elements, managed by JavaScript, using the `role="tablist"` pattern.

- **Semantic HTML:** While it may look like a set of radio buttons, using the ARIA `tablist` pattern is the standard for connecting the control to a dynamic content `tabpanel`.

- **State Management:** JavaScript is required to manage the `aria&hyphen;selected` state, `tabindex` (setting inactive tabs to `&hyphen;1`), and the logic for showing/hiding the content panels.

- `Tab`**:** The `Tab` key moves focus to the *active* segment in the control.

- `Left/Right Arrow Keys`**:** When a segment is focused, the arrow keys navigate between the segments. As the user moves focus, the selection should follow, and the content below should update immediately.

- `Home/End`**:** (Optional) Moves focus to the first or last segment.

- `role="tablist"`**:** Apply to the container element.

- `role="tab"`**:** Apply to each segment (button).

- `role="tabpanel"`**:** Apply to the content container that changes.

- `aria&hyphen;selected="true"`**:** Apply to the active segment. All other segments must have `aria&hyphen;selected="false"`.

- `aria&hyphen;controls`**:** The `role="tab"` element should have this attribute, pointing to the `id` of its corresponding `tabpanel`.