
# Guidelines

---

## Definition

**Mobile Navigation** is the primary tool for users to move between different sections of an application or website on small screens. It condenses the extensive navigation options found on a desktop into a space&hyphen;efficient, toggle&hyphen;able menu, commonly known as a "hamburger menu." This component ensures users have consistent and predictable access to the most important parts of the service from any page.

---

## Usage

As a foundational component, mobile navigation is mandatory for ensuring a consistent brand experience and providing core user orientation.
Use the mobile navigation component to:

- Provide users with access to the main sections and services of the application.

- House secondary actions like accessing user settings, help sections, or changing company context.

- Serve as the entry point to a deeper information architecture, potentially linking to secondary or vertical menus within its panel.

---

## Behavior

- **Collapsed State:** By default, the navigation is in a collapsed state, represented by a toggle icon (hamburger icon). This bar remains fixed or "sticky" at the top of the screen as the user scrolls, ensuring it's always accessible.

- **Expansion:** Tapping the toggle icon reveals the full navigation menu, typically sliding in from the side as a drawer or overlaying the current page.

- **Interaction:** While the navigation menu is open, the page content behind it is often inert, covered by a scrim or overlay to focus the user's attention on the menu options.

- **Closing:** Users can close the menu by tapping the close icon (`X`), tapping outside the menu area on the scrim, or selecting a navigation item.

---

## UI Guidelines

- **Navigation Bar:** The visible, fixed bar should contain the menu toggle (hamburger icon) and the service logo. It must not be obscured by other elements.

- **Menu Panel:** The expanded menu should display navigation links as a clear, vertical list. This ensures links are easy to read and tap.

- **Consistency:** The structure and options within the navigation menu must be consistent across the entire application to maintain predictability for the user.

- **Responsiveness:** This component is the mobile&hyphen;specific, collapsed version of the main desktop navigation. As the viewport width increases, it should seamlessly transition into the horizontal desktop navigation bar.

---

## Accessibility

Ensuring navigation is accessible is critical for allowing all users to interact with the service effectively.

- **Keyboard Navigation:** All elements within the navigation bar and the expanded menu, especially links and buttons, must be fully accessible and operable using only a keyboard.

- **Focus Management:**

- **Skip Navigation Links:** A "Skip to main content" link should be provided as the first focusable element to allow users to bypass the navigation and go directly to the page's primary content.

- **ARIA Landmarks:** Use ARIA landmarks to define page regions. The navigation bar should be wrapped in a `<nav>` element or have `role="navigation"` to identify it for screen readers.

---

## Web Specific

- **Sticky Positioning:** The navigation bar should use `position: sticky` or `position: fixed` in CSS to remain at the top of the viewport during scrolling. Exceptions can be made on small screens if a bottom toolbar also needs to be fixed, but this should be handled carefully to avoid taking up too much vertical space.

- **Responsive Breakpoints:** This mobile navigation pattern is the default for narrow viewports. It must smoothly transform into the horizontal desktop navigation bar as the screen width increases past defined breakpoints.

---

## Developer Notes

- **JavaScript Requirement:** This component is dynamic and requires JavaScript to handle the toggling (opening/closing) of the navigation menu. We recommend creating custom scripts based on the provided examples (`nc4navigation.js`, `app.js`).

- **Semantic HTML:** Use a `<button>` element for the menu toggle icon. The expanded menu should be a `<ul>` containing list items (`<li>`) and links (`<a>`).

- **State Management:** The open/closed state of the menu should be managed with an `aria&hyphen;expanded` attribute on the toggle button, which should be updated dynamically.

- When the menu is opened, keyboard focus must move to and be trapped within the menu panel.

- The focus order must be logical, moving predictably through the navigation links.

- When the menu is closed, focus must return to the toggle button that opened it.

- The focus indicator must always be clearly visible.