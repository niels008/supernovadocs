
# Guidelines

---

The **Horizontal Menu** is the primary, top&hyphen;level navigation for a website or application. It's a persistent bar, usually at the top of the page, that organizes and presents links to the most important sections and services.

---

## Usage

Use the Horizontal Menu to provide a consistent, global "map" of your site. It should answer the user's question, "Where am I, and where can I go?"


### Do's and Don'ts

- **Organize content logically.** The order of your menu items should reflect a clear and predictable structure.

- **Use clear and descriptive category labels.** Users should understand what a section contains just from the label.

- **Place popular categories at the beginning and end.** This "serial position effect" makes them easier to find and remember.

- **Limit the number of levels.** Avoid complex, multi&hyphen;level dropdowns (mega&hyphen;menus). A simple, flat hierarchy is easier to navigate.

- **Don't use it for page&hyphen;specific actions.** Page&hyphen;level actions belong in a different component, closer to the content they affect.

---

## Behavior and UI Guidelines

### Horizontal Menu (Main Links)

- **Order:** The menu items are organized horizontally. The most important, general items (like a service name) are on the left, and secondary items (like "Settings" or "Help") are often on the right.

- **Active State:** The user's current location must be clearly indicated with a visual "active" state on the corresponding menu link.

### Service Name & Dropdown

This refers to a specific dropdown component often placed at the far left of the horizontal menu, which acts as a site or service switcher.

- **Service List:** When this dropdown is opened, list the available services **alphabetically**.

- **Exceptions:** "Home" or primary landing pages can be placed at the top of this list, above the alphabetical items.

- **Naming:** Avoid generically naming the main landing page "Home page." Use the service or product name instead (e.g., "Mijn Youforce").

- **Badges:** You can optionally use **badges with notification counters** on items in this list to draw attention to updates.

---

## Accessibility

As the primary navigation, the menu must be fully accessible.

- **Landmark:** The entire menu **must** be wrapped in a `<nav>` element with an `aria&hyphen;label` (e.g., `aria&hyphen;label="Main navigation"`) to identify it as a navigation landmark.

- **List Structure:** The menu links **must** be structured as an unordered list (`<ul>`) with list items (`<li>`) and links (`<a>`). This provides a clear structure for screen readers.

- **Current Page:** The link for the current page **must** have `aria&hyphen;current="page"` to inform screen reader users of their current location.

- **Keyboard Interaction:**

---

## Web Specific

- **Responsiveness:** A horizontal menu is only suitable for desktop viewports. On smaller screens (tablets and mobile), this component must collapse into a "hamburger" menu (Mobile Navigation pattern) to save space.

---

## Developer Notes

- **Semantic HTML is mandatory.** Do not build a navigation menu out of `<div>` elements.

- The `aria&hyphen;current="page"` attribute is the modern, recommended way to indicate the active link.

- Users must be able to `Tab` through each link in the menu.

- If the menu contains dropdowns, they must be operable with `Enter`, `Space`, and the `Arrow Keys`.