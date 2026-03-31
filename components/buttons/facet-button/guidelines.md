
# Guidelines

---

A **Facet Button** (or Facet) is a single, selectable option used within a filter group. A collection of facets allows users to refine and narrow large datasets (e.g., search results or a product list) based on specific attributes like category, color, or brand.

---

## Usage


Use facet filters when users need to explore a large set of content and require the ability to drill down using multiple, non&hyphen;exclusive attributes.


### Do's and Don'ts

- **Allow multiple selections.** Facets in a group should be non&hyphen;exclusive (e.g., a user can select both "Red" and "Blue").

- **Include an "All" option.** An "All [Category]" option (e.g., "All Colors") should be included and set as the default selection.

- **Don't use for single&hyphen;select.** If options are mutually exclusive (e.g., "Sort by Price"), use a Segmented Control or Radio Buttons instead.

---

## Behavior and UI Guidelines

### Behavior

- **Component:** The "facet button" is best implemented as a **checkbox** with a visible label.

- **Interaction:** Clicking a facet checkbox selects it. This should dynamically update the content (or be batched until an "Apply" button is pressed).

- **"All" Option Behavior:**

### UI Guidelines

- **Grouping:** A set of related facets (e.g., "Red," "Green," "Blue") must be visually grouped under a clear title (e.g., "Color").

- **Labels:** Each facet must have a clear, concise text label.

---

## Accessibility

Properly grouping the facets is the most critical accessibility consideration.

- **Grouping:** The entire group of facets (e.g., the "Color" filter) **must** be wrapped in a `<fieldset>` element. This treats the group as a single unit.

- **Group Label:** The group **must** be labeled using a `<legend>` element (e.g., `<legend>Filter by Color</legend>`). This is the only accessible way to label a fieldset.

- **Facet Options:** Each selectable facet **must** be a semantic `<input type="checkbox">` with a corresponding `<label>`.

- **Keyboard Interaction:** Users must be able to navigate between each facet option using the `Tab` key and select/deselect an option using the `Space` key.

---

## Web Specific

- This pattern is built using standard HTML form elements (`<fieldset>`, `<legend>`, `<input type="checkbox">`, `<label>`), ensuring broad compatibility across all browsers and devices.

---

## Developer Notes

- **Semantic HTML is mandatory** for this component to be accessible. Do not build "fake" checkboxes with `<div>` elements.

- The `<label>` must be programmatically associated with the `<input>` using the `for` and `id` attributes.

- The "All" option is selected by default.

- When a user selects a specific option (e.g., "Red"), the "All" option automatically deselects.

- If a user deselects all specific options, the "All" option should automatically be re&hyphen;selected.