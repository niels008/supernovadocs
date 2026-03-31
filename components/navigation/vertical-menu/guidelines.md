
# Guidelines

---

A **Vertical Menu** (often called a sidebar) is a navigation component that displays links in a vertical list. It is typically placed on the left or right side of the main content and is used for secondary, in&hyphen;app navigation that is specific to a particular section of the application.

---

## Usage

Use a vertical menu when your application or a specific section has too many navigation items to fit comfortably in a [Horizontal Menu](#) or when you need to show a persistent, multi&hyphen;level navigation structure.


### Do's and Don'ts

- **Group similar options into categories** and give them clear menu titles for faster visual navigation.

- **Make the menu collapsible** (optional) to create more space for the main content area.

- **Be consistent** with its placement (left or right side).

- **Don't use it for primary, site&hyphen;wide navigation.** That is the job of the main [Horizontal Menu](#).

- **Don't overstuff it.** Use categories and collapsible sections to manage long lists of links.

---

## Behavior and UI Guidelines

### Behavior

- **Collapsible:** The menu can be designed to be collapsible (hidden or minimized to icons) to maximize screen space for content. A toggle button (e.g., a "hamburger" icon) is used to open and close it.

- **Categories:** If the menu contains many items, they should be grouped under category titles. These categories can be designed as expandable/collapsible accordions to keep the menu tidy.

- **Active State:** The item corresponding to the user's current page or view **must** be visually highlighted (e.g., bold text, different background color) to provide orientation.

### UI Guidelines

- **Placement:** The vertical menu is typically placed on the **left side** of the page, as this is the most common and expected location.

- **Labels:** Menu items should have clear, concise text labels. Icons are optional but can help with quick recognition.

- **Grouping:** Use visual separators or clear "menu titles" (subheadings) to separate groups of links, as noted in the "Do's."

---

## Accessibility

- **Landmark:** The entire menu **must** be wrapped in a `<nav>` element with a unique `aria&hyphen;label` to distinguish it from other navigation (e.g., `aria&hyphen;label="Secondary navigation"` or `aria&hyphen;label="Page settings"`).

- **List Structure:** The menu links **must** be structured as an unordered list (`<ul>`) with list items (`<li>`) and links (`<a>`).

- **Current Page:** The link for the user's current location **must** have the `aria&hyphen;current="page"` attribute.

- **Keyboard Interaction:** The menu must be fully navigable using the `Tab` key.

- **Collapsible Controls:** If you use expandable categories or a main hide/show toggle, the button that controls this **must** use the `aria&hyphen;expanded` and `aria&hyphen;controls` attributes.

---

## Web Specific

- **Positioning:** The menu is often styled with `position: sticky` or `position: fixed` so that it remains visible on the screen as the user scrolls the main content.

- **Responsiveness:** On mobile viewports, the vertical menu is almost always hidden by default and is revealed as a drawer, following the [Mobile Navigation](#) pattern.

---

## Developer Notes

- **Semantic HTML:** The use of `<nav>`, `<ul>`, `<li>`, and `<a>` is critical for accessibility.

- **State Management:** JavaScript is required to manage the state of a collapsible menu (open/closed) and any expandable sub&hyphen;categories (`aria&hyphen;expanded` state).

- `aria&hyphen;current="page"` is the most important attribute for indicating the user's current location within the menu.