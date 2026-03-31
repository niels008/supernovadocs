
# Guidelines

---

**Tabs** are a navigation component used to organize and present related content in separate, switchable views. They allow users to explore different subsections of information within the same context without leaving the page. 📑

---

## Usage

Use tabs to group related content when you need to break it down into manageable sections.


### When to Use

- When you have **multiple, related datasets** or topics that can be logically divided.

- To organize content within a single component like a group box or grid, keeping the user focused on one context.

### When Not to Use

- **Don't assign actions or commands** to tabs; they are for navigation, not for triggering actions. Use buttons instead.

- **Don't nest tabs** inside other tabs. If you have a complex hierarchy, use a different page layout to show the relationship.

- **Avoid using tabs for unrelated content**. If the sections aren't closely related, they probably belong on separate pages.

---

## Behavior and UI Guidelines

### Behavior

- The **first tab in the set is selected by default** when the page loads.

- Selecting a tab immediately displays its corresponding content panel.

- The tab list itself remains visible and in the same position, regardless of which tab is active.

### UI Guidelines

- **Labeling:**

- **Quantity:** Use a **maximum of 7 tabs** to ensure they fit neatly on a single row without wrapping or scrolling.

- **Content Panels:** **Avoid scrollbars within tab panels**. If content is too long, it may indicate that a different component or a separate page is needed.

---

## Accessibility

### 
Keyboard Interactions

Tabs are a composite widget and must follow a specific keyboard interaction model to be accessible.

- The entire tab component should have **two main tab stops**: one for the list of tabs (`tablist`) and one for the active content panel (`tabpanel`).

- `Tab`** Key**:

- **Arrow Keys (**`Left`**/**`Right`**)**:

### ARIA Roles and Attributes

Proper ARIA implementation is critical for screen reader users.

- `role="tablist"`: On the container element for the tabs.

- `role="tab"`: On each individual tab element.

- `role="tabpanel"`: On each container for the tab's content.

- `aria&hyphen;selected="true"`: On the active tab element; all other tabs should have `aria&hyphen;selected="false"`.

- `aria&hyphen;controls="panel&hyphen;id"`: On each tab, pointing to the `id` of its corresponding `tabpanel`.

- `aria&hyphen;labelledby="tab&hyphen;id"`: On each `tabpanel`, pointing to the `id` of its corresponding `tab`.

---

## Web Specific

The ARIA Tabs pattern is a well&hyphen;defined standard and is broadly supported across modern browsers and assistive technologies when implemented correctly. There are no significant browser&hyphen;specific quirks to note.

---

## Developer Notes

- **JavaScript is required** to manage the state of the tabs, including which tab is active and which panel is visible.

- Developers must dynamically update the `aria&hyphen;selected` attribute and the visibility of the tab panels when a user selects a new tab.

- Ensure the **keyboard interactions** (especially `Tab` vs. arrow keys) are implemented exactly as described in the [WAI&hyphen;ARIA Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

- The focus management logic is key: `Tab` key moves you *out* of the tab list, while arrow keys move you *within* it.

- Use a short **noun or noun phrase** for tab labels (e.g., "Settings," "User Profile").

- **Don't use sentences**, abbreviations, or ending punctuation in labels.

- When focus is on an active tab, pressing `Tab` moves focus to the **first interactive element inside the tab panel**.

- If the panel has no interactive elements, pressing `Tab` moves focus to the panel itself to allow for scrolling.

- When focus is on a tab, the `Left`** and **`Right`** arrow keys** navigate between the tabs.

- This component uses the **"selection follows focus"** model: as you navigate with the arrow keys, the selected tab and its content panel update automatically.