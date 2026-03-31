
# Guidelines

---

A **Breadcrumb** is a secondary navigation component that shows the user's current location within the site's hierarchy. It provides a clickable trail of links from the homepage to the page the user is currently on, allowing them to easily trace their path back.

---

## Usage

Use breadcrumbs on pages that are more than one level deep in your site structure. They help with orientation and allow users to browse back to higher&hyphen;level pages easily.


### Do's and Don'ts

- **Reflect the site hierarchy.** Breadcrumbs must show the path from the highest level (usually the homepage) to the current page.

- **Make them clickable.** All items in the breadcrumb, except for the current page, must be links.

- **Highlight the current location.** The last item in the trail—representing the user's current page—should be visually distinct and non&hyphen;clickable.

- **Use clear and descriptive labels** for each page link.

- **Be consistent.** Place them in the same location on all pages that have them (typically at the top of the content area).

- **Allow more sub&hyphen;sections.** They are designed to support deep, hierarchical structures.

- **Don't use breadcrumbs on top&hyphen;level pages** or pages in the main navigation (like the homepage).

- **Don't miss levels.** The path must be complete to avoid confusing the user.

- **Don't rely on breadcrumbs for primary navigation.** They are a secondary aid, not a replacement for the main navigation menu.

- **Don't overwhelm with too many levels.** While they support deep structures, an overly complex breadcrumb might indicate a problem with the site's information architecture.

---

## Behavior and UI Guidelines

### Behavior

- **Interaction:** All items in the breadcrumb are links, except for the last one.

- **Current Page:** The last item in the breadcrumb represents the user's current page. It is **not interactive** (not a link) and should be visually emphasized (e.g., using bold text) to signify it's the active location.

- **Separators:** A visual separator (like a `>` or `/`) is used between each link to indicate the forward&hyphen;moving hierarchy.

### UI Guidelines

- **Placement:** Breadcrumbs should be placed in a consistent location on every page, typically at the top of the main content area, below the primary header.

- **Labels:** Labels should match the page titles they link to as closely as possible.

- **Clarity:** The design should be simple and unobtrusive. It is a secondary, helpful element, not a primary feature.

---

## Accessibility

A breadcrumb trail is a list of links, and it's critical to mark it up semantically.

- **Landmark:** The entire component must be wrapped in a `<nav>` element with an `aria&hyphen;label="breadcrumb"` to identify it as a landmark for screen reader users.

- **List Structure:** The breadcrumb **must** be structured as an **ordered list (**`<ol>`**)** because it represents a sequential path. Each item is an `<li>`.

- **Current Page:** The last item (the current page) **must** have the `aria&hyphen;current="page"` attribute. This clearly identifies it as the active page to assistive technologies.

---

## Web Specific

- This component is built from standard, semantic HTML elements (`<nav>`, `<ol>`, `<li>`, `<a>`) and is fully supported by all browsers.

- The visual separators (`/`) should be added via CSS (`::before` pseudo&hyphen;element) and hidden from screen readers using `aria&hyphen;hidden="true"`.

---

## Developer Notes

- **Do not use **`aria&hyphen;hidden`** to add the separator in the HTML.** This is an inaccessible practice. Use CSS pseudo&hyphen;elements.

- **Semantic Implementation is Mandatory:** The `nav > ol > li` structure is essential for accessibility.

- **Example Implementation:**

```html  
<nav aria-label="breadcrumb">
  <ol>
    <li>
      <a href="/">Home</a>
    </li>
    <li>
      <a href="/section/">Section</a>
    </li>
    <li>
      <span aria-current="page">Current Page</span>
    </li>
  </ol>
</nav>  
```