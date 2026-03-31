
# Guidelines

---

An **empty state** is a screen or component area that is shown when there is no content or data to display. Instead of showing a blank space, an empty state provides context, guidance, and encourages user interaction to populate the area with content. It's a crucial part of a positive user experience, turning a moment of nothing into an opportunity.

---

## Usage


Use an empty state component in the following situations:

- **First&hyphen;Time Use:** When a user interacts with a feature for the first time and hasn't created any content yet (e.g., "You have no projects yet").

- **No Results:** When a user's search, filter, or query yields no matching results (e.g., "No results found for 'Design System'").

- **User&hyphen;Cleared Content:** After a user has completed all tasks or cleared all items from a list (e.g., "Inbox zero! All tasks completed").

- **Errors or Failures:** When data fails to load due to an error, or the user lacks the necessary permissions to view the content.

---

## Behavior

- **Content Replacement:** The empty state component should occupy the space where the list, table, or data would normally appear. It is not an overlay.

- **Static Display:** It is a static component that remains visible until the condition causing it is resolved (e.g., data is loaded, or the user creates a new item).

- **Action&hyphen;Oriented:** The primary goal is to guide the user. It should clearly communicate what the user can do next to move forward.

---

## UI Guidelines


An effective empty state typically consists of three key elements:


### 1. Visual (Illustration or Icon)

- **Relevance:** The graphic should be contextually relevant to the content that is missing.

- **Tone:** Use visuals to set a friendly, helpful, and on&hyphen;brand tone. Avoid sad or negative imagery for user&hyphen;cleared states.

- **Simplicity:** Keep illustrations clean and easy to understand. SVGs are recommended for scalability.

### 2. Textual Message

- **Headline:** A clear, concise headline that explains the situation in a few words (e.g., "Create your first invoice"). Use a heading element like `<h2>`.

- **Description:** A short sentence or two that provides more context or explains the benefit of taking action (e.g., "Get started by creating an invoice for one of your clients.").

### 3. Call to Action (CTA)

- **Primary Action:** Include a prominent button or link that guides the user to the single most logical next step (e.g., a "New Project" button).

- **Clear Label:** The CTA label should be action&hyphen;oriented and specific (e.g., "Add a new client" is better than "Click here").

---

## Accessibility

- **Semantic HTML:** Use appropriate heading levels (e.g., `<h2>` for the headline) to structure the content logically for screen readers.

- **Image Alt Text:** If the illustration is purely decorative, use an empty alt attribute (`alt=""`). If it conveys important information, provide a concise, descriptive alt text.

- **Focusable CTA:** The call&hyphen;to&hyphen;action button or link must be focusable and clearly labeled for keyboard and screen reader users.

- **Color Contrast:** Ensure that all text and graphical elements meet WCAG AA contrast ratio standards.

---

## Web Specific

- **Responsiveness:** The empty state layout, including the illustration and text, must adapt gracefully to different screen sizes, from mobile to desktop.

- **Performance:** Optimize illustrations (e.g., use compressed SVGs) to ensure they do not negatively impact page load times.

- **Placement:** The empty state should be centered vertically and horizontally within the container it occupies.

---