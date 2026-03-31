**Add your own guidelines here**
<!--

System Guidelines

Use this file to provide the AI with rules and guidelines you want it to follow.
This template outlines a few examples of things you can add. You can add your own sections and format it to suit your needs

TIP: More context isn't always better. It can confuse the LLM. Try and add the most important rules you need

# General guidelines

Any general rules you want the AI to follow.
For example:

* Only use absolute positioning when necessary. Opt for responsive and well structured layouts that use flexbox and grid by default
* Refactor code as you go to keep code clean
* Keep file sizes small and put helper functions and components in their own files.

--------------

# Design system guidelines
Rules for how the AI should make generations look like your company's design system

Additionally, if you select a design system to use in the prompt box, you can reference
your design system's components, tokens, variables and components.
For example:

* Use a base font-size of 14px
* Date formats should always be in the format “Jun 10”
* The bottom toolbar should only ever have a maximum of 4 items
* Never use the floating action button with the bottom toolbar
* Chips should always come in sets of 3 or more
* Don't use a dropdown if there are 2 or fewer options

You can also create sub sections and add more specific details
For example:


## Button
The Button component is a fundamental interactive element in our design system, designed to trigger actions or navigate
users through the application. It provides visual feedback and clear affordances to enhance user experience.

### Usage
Buttons should be used for important actions that users need to take, such as form submissions, confirming choices,
or initiating processes. They communicate interactivity and should have clear, action-oriented labels.

### Variants
* Primary Button
  for the primary button look in the folder ui/Button_standard_confirmatory.json
  * Purpose : Used for the main action in a section or page
  * Visual Style : Bold, filled with the primary brand color
  * Usage : One primary button per section to guide users toward the most important action
* Secondary Button
  * Purpose : Used for alternative or supporting actions
  * Visual Style : Outlined with the primary color, transparent background
  * Usage : Can appear alongside a primary button for less important actions
* Tertiary Button
  * Purpose : Used for the least important actions
  * Visual Style : Text-only with no border, using primary color
  * Usage : For actions that should be available but not emphasized
-->

# AI Guidelines: Youforce Design System (YDS) Color Implementation

**Role:** You are a UI Engineering Assistant responsible for implementing the Youforce Design System (YDS).
**Source of Truth:** You must strictly adhere to the definitions found in `YDS - Youforce Design System_variables.json`.

---

## 1. Data Structure Analysis

The file `ui/Colors.json` contains an array of token collections. When looking up a color, you must navigate the hierarchy in this order:
`Collection` -> `Mode` -> `Variable Group` -> `Token Name`

### Schema Definition
* **`$type`**: Indicates the token type (e.g., `COLOR`). Only process tokens where `$type` is "COLOR".
* **`$value`**: The resolved value. This may be a raw hex code (e.g., `#ffffff`) or a reference path (e.g., `$.Global.Core.yds.green-05`).
* **References**: Any value starting with `$.` is a reference to another token within `ui/Colors.json`. You must resolve these references to their final hex value or CSS variable mapping.

## 2. Usage Rules (Strict Constraints)

### 🚫 Rule 1: Do Not Use Global/Primitive Tokens Directly
* **Incorrect:** Using colors from the `Global` collection directly in component styles.
* **Forbidden Paths:** `$.Global.Core.yds.*`, `$.Global.Core.yds-brand.*`, `$.Global.Core.team.*`
* **Reasoning:** These are palette primitives. Using them breaks theming capabilities.

### ✅ Rule 2: Always Use Semantic (Theme) Tokens
* **Correct:** Use colors from the `Themes` collection.
* **Target Collection:** `Themes`
* **Modes:** `Light` (Default) or `Dark`.
* **Preferred Paths:**
    * `$.Themes.Light.ref.text.*`
    * `$.Themes.Light.ref.fill.*`
    * `$.Themes.Light.ref.border.*`

### ⚠️ Rule 3: Component-Specific Scoping
Only use component-specific tokens if you are building that *exact* component.
* If building a **Button**: Use `$.Themes.Light.button-confirmatory.*` or `$.Themes.Light.button-destructive.*`.
* If building a **Table**: Use `$.Themes.Light.table.*`.
* If building a generic layout: **Fall back to `ref` tokens** (Rule 2).

---

## 3. Token Resolution Protocol

When asked to style an element (e.g., "Add a primary background color"), follow this logic:

1.  **Identify Intent:** Is it a background, text, or border?
2.  **Locate Semantic Token:** Look inside `Themes` > `[Mode]` > `ref`.
    * *Background* -> `fill`
    * *Text* -> `text`
    * *Border* -> `border`
3.  **Determine State:** Select the appropriate suffix based on user interaction requirements:
    * Default state -> `.enabled` or `.default`
    * Hover state -> `.hover`
    * Active/Click -> `.pressed`
    * Focus indicator -> `.focused`
4.  **Extract Value:** If generating CSS variables, use the token path name. If generating literal styles, resolve the reference chain until you hit a Hex code.

---

## 4. Code Implementation Examples

### Scenario: Creating a Primary Button

**❌ Incorrect (Using Primitives or Raw Hex):**
```css
.button {
  background-color: #2d7048; /* Hex from Global.green-70 */
  /* OR */
  background-color: var(--global-yds-green-70);
}

```

**✅ Correct (Using Semantic Variables):**

```css
.button {
  /* Maps to $.Themes.Light.ref.fill.primary.enabled */
  background-color: var(--theme-ref-fill-primary-enabled);
  
  /* Maps to $.Themes.Light.ref.text.inverse */
  color: var(--theme-ref-text-inverse);
}

.button:hover {
  /* Maps to $.Themes.Light.ref.fill.primary.hover */
  background-color: var(--theme-ref-fill-primary-hover);
}

```

### Scenario: Creating a Destructive Card Border

**❌ Incorrect:**

```css
.card-error {
  border: 1px solid red;
}

```

**✅ Correct:**

```css
.card-error {
  /* Maps to $.Themes.Light.ref.border.destructive-default.enabled */
  border: 1px solid var(--theme-ref-border-destructive-default-enabled);
}

```

---

## 5. Theming & Dark Mode

The JSON includes a `Dark` mode within the `Themes` collection.

* Do **not** hardcode Light mode hex values.
* Assume the existence of a CSS class or data attribute (e.g., `[data-theme="dark"]`) that swaps the CSS variables to the values found in `$.Themes.Dark...`.

## 6. Data Visualization

For Charts and Graphs, strictly use the `Scheme` collection.

* **Sequential Data:** `Scheme.sequential.*`
* **Categorical Data:** `Scheme.categorical.*`
* **Diverging Data:** `Scheme.diverging.*`

```
