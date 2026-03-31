
# Guidelines

---

An **alert** is a short, attention&hyphen;grabbing message that informs users about important events or issues. It provides feedback about the state of the system or a user’s action, and may require the user’s attention or response.

---




## **Usage**

Use an alert when:

- The user needs to pay attention to something unexpected.

- The user may need to change their course of action.

- The message should remain visible until it is acknowledged or handled.



**Do:**

- Use only for critical or high&hyphen;priority messaging.

- Present clear actions that guide the user.

- Ensure alerts remain visible long enough to be read.

- Use visual cues, such as icons and color, to provide additional context.

- Allow users to dismiss the alert when appropriate.



**Don’t:**

- Overload users with an excessive number of alerts.

- Use alerts for confirming choices (use a dialog instead).

- Block important UI elements.

- Steal keyboard focus or interrupt ongoing tasks.

- Use *italic text* within the alert message, as it can reduce readability and accessibility.

---




## **Behavior**

- Alerts should appear in **predictable locations** (e.g., top of page or section).

- Alerts should **not disappear automatically** unless the information is purely transient (e.g., toast notifications).

- When persistent, alerts should remain until **dismissed** or **resolved**.

- Animations (if any) should be **subtle** and not distract from reading.

---




## **Accessibility**

People with visual, cognitive, or physical impairments are more prone to errors when entering data or interacting with forms. Accessible alerts and error feedback help users understand and correct issues quickly.



**General Guidelines:**

- Avoid alerts that disappear automatically. They can cause users to miss important information and may fail WCAG 2.0 success criterion 2.2.3 (No Timing).

- Avoid frequent interruptions that break reading focus. This may fail WCAG 2.0 success criterion 2.2.4 (Interruptions).

- Provide a way to turn off nonessential alerts to improve usability for people with visual or cognitive disabilities.

- Never rely on color or hidden icons alone to convey importance—always include text and/or an icon visible to assistive technology.



**Form Error Handling:**

- Describe the problem clearly and provide actionable advice on how to resolve it.

- Programmatically associate each error message with its corresponding form control using **aria&hyphen;describedby**.

- Move keyboard focus to the container of the list of errors once they are generated.

- Use **WAI&hyphen;ARIA live regions** (for example, aria&hyphen;live="assertive") to notify screen reader users of new feedback.

- Combine **aria&hyphen;describedby**, **aria&hyphen;invalid**, and a **live region** for fully accessible form validation.

- Ensure JavaScript&hyphen;based validation messages are announced to assistive technologies.

- The element referenced by **aria&hyphen;describedby** must not itself use **role=“alert”**, as this can cause assistive technology conflicts.

---

### **Browser and Screen Reader Quirks**

Screen readers do not handle alerts uniformly across browsers. Testing with multiple assistive technologies is essential.

**Known issues:**

- The element referenced by **aria&hyphen;describedby** cannot also use **role=“alert”**.

- VoiceOver fails to read a referenced role=“alert” element when the input is in focus.

- NVDA may read alerts twice if they appear while an input is focused—once for the role=“alert” and once for the aria&hyphen;describedby association.

- NVDA sometimes needs a small delay to detect new alerts; use a short JavaScript setTimeout before displaying them.




---

## Alternatives

  
| Column 1 | Column 2 |  
| --- | --- |  
| Use case | Recommended pattern |  
| Brief, non&hyphen;blocking feedback that doesn’t require user action | **Toast message** |  
| Passive updates or background information | I**nformational message** or **Badge** |  
| Confirmation of user choices | **Dialog** |  


---

## **Attention levels**


### **High attention (red)**

Use for issues that require **immediate attention or action**.
Examples:


- Alerts – critical messages requiring prompt attention

- Errors – user or system actions that failed

- Exceptions – system anomalies or failures

- Confirmations – potentially destructive actions needing user confirmation

### **Medium attention (yellow)**

Use for situations that need **awareness but not immediate action**.
Examples:

- Warnings – cautionary information

- Acknowledgments – feedback about user actions

- Success messages – confirmation of completed actions

### **Low attention (blue)**

### Use for **informational or passive notifications**.
Examples:

- Informational messages – updates or system states

- Badges – indicators that something new is available

---

## Status Feedback Colors

  
| Column 1 | Column 2 | Column 3 |  
| --- | --- | --- |  
| Type | Color | Example |  
| Success | Green | Form submitted successfully |  
| Error | Red | Connection failed |  
| Warning | Yellow | Password will expire soon |  
| Info | Blue | New version available |  
