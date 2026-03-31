
# Guidelines

---

A **Badge** (also known as a pill or notification indicator) is a small, circular element that contains a number. It's used to display a count and draw a user's attention to an item that has updates or requires action. 🔔

---

## Usage

### 
When to Use

- Use a badge to **attract a user's attention** to a specific feature or section that needs to be addressed, such as unread messages, new tasks, or items in a shopping cart.

### When Not to Use

- A badge should **never be a standalone, floating element**. It must always be placed in a direct relationship with the object it quantifies (like an icon, button, or navigation link). If you can't place it next to the related item, use a different component that provides more context.

---

## Behavior and UI Guidelines

### 
Behavior

- A badge is **static and non&hyphen;interactive by default**. Its primary purpose is to display information.

- It should only be displayed when there is **one or more items** to count. Do not show a badge with "0".

- If the user isn't on the detailed view of the object the badge refers to, the badge and its associated element should be **linkable**, taking the user to the relevant page.

### UI Guidelines

- **Small:** Ideal for condensed parts of the UI where space is limited.

- **Medium (default):** Use where content has more breathing room. This size also provides a sufficient click target when used with only an icon.

- **Large:** Best for page headers or titles where the information needs extra prominence.

Badges are color&hyphen;coded to convey semantic meaning:

- **Info:** For neutral, informative, or new metadata.

- **Success:** Communicates a successful action or completion.

- **Warning:** Indicates that something requires attention.

- **Danger:** Signals a problem or error that needs to be addressed immediately.

---

## Accessibility

- **Icon&hyphen;only Badges:** When a badge's context is provided only by an icon, the icon **must have an **`aria&hyphen;label` that clearly identifies what the badge represents (e.g., `aria&hyphen;label="Notifications"`).

- **Icon with Text:** If an icon is purely decorative and appears next to visible text, it **must use **`aria&hyphen;hidden="true"` to prevent screen readers from announcing it redundantly.

- **Clarifying Context:** When a badge is inline with the content it supports, its meaning must be clear. If necessary, add **screen&hyphen;reader&hyphen;only text** to provide context.

- **Associating Content:** If a badge isn't directly inline with the content it supports, use `aria&hyphen;describedby` to programmatically link them. Note that this attribute works most reliably on focusable elements and headings.

---

## Web Specific

- Badges are typically implemented as `inline&hyphen;block` elements, allowing them to sit alongside text, icons, or other components without disrupting the layout flow. Their responsive behavior is managed by the container they are placed in.

---

## Developer Notes

- **Semantic Implementation is Key:** The accessibility of a badge depends heavily on its HTML implementation.

- **Use **`aria&hyphen;label`** for icons** that stand alone to provide context for the badge.

- **Use **`aria&hyphen;hidden="true"`** for decorative icons** next to text to avoid repetitive announcements.

- **Provide **`sr&hyphen;only`** text** when the badge's numerical value needs clarification for screen reader users.

- When linking a badge to its content from a distance, use a unique `id` on the badge and reference it with `aria&hyphen;describedby` on the element it describes (e.g., `<h2 aria&hyphen;describedby="badge&hyphen;id">`).

- *Example:* `<gl&hyphen;badge>9</gl&hyphen;badge><span class="sr&hyphen;only">to&hyphen;do's</span>` clarifies what the number "9" quantifies.