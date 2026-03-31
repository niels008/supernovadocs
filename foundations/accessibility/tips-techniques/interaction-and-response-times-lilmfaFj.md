
# Interaction and response times

---

Effective interaction design provides clear, timely feedback to make users feel in control. When a user interacts with the application, it should respond quickly and automatically update the interface to reflect the result of their actions, eliminating the need for manual refreshes.

---

### **General Principles**

- **Provide Immediate Feedback:** The system must immediately acknowledge user actions to confirm that the input was received. This prevents uncertainty and gives the user confidence that the application is working correctly.

- **Update Automatically:** When a user completes an action (e.g., adding a new sick leave request), the corresponding list or view must update automatically to show the new entry. Users should not have to reload the page to see their changes.

- **Support Undo Actions:** General support for undoing actions is crucial for a forgiving and stress&hyphen;free user experience.

---

### **Response Time Guidelines**

To ensure a smooth and responsive feel, we follow established time&hyphen;based guidelines for feedback.

- **Immediate Actions (< 100ms):** Any action that takes less than 0.1 seconds (100 ms) feels instantaneous to the user. For these quick operations, no explicit feedback is necessary because the result itself is the feedback.

- **Longer Actions (> 100ms):** When an action isn't immediately obvious (e.g., saving a file to a remote server), it is necessary to provide transient feedback that the action was completed successfully. For processes that take longer, we use a **spinner** to indicate that the system is working. If the process does not resolve within 6&hyphen;10 seconds, a system error should be displayed.

---

### **Animation and Transition Speed**

Our standard interaction timing is **300ms**, which we apply across UI elements like hover effects. This duration is carefully chosen to feel responsive without being jarring.

- **Example (Hover Effect):** When a user's mouse enters an interactive element, the transition to the hover state takes 300ms. When the mouse leaves, it takes another 300ms to transition back to the default state. This creates a total interaction time of 600ms, which provides a deliberate, high&hyphen;quality feel while remaining fast enough for efficient navigation. This timing also provides a small buffer for performance when multiple animations occur at once.

---

### **Accessibility Considerations**

Accessibility is a primary concern in our interaction design.

- **Controlling Animation Speed:** Users with cognitive disabilities may need more time to process information. Where possible, we should allow users to control the speed of animations.

- **Avoiding Flashing Animations:** Rapid or flashing animations can trigger seizures in individuals with photosensitive epilepsy. All animations must comply with accessibility guidelines to avoid causing harmful effects.

---

## Examples

The messages presented in the example should be displayed after 5 seconds to help the user understand that there is a progress or loading progress active.

  
![Upload message NL](https://studio-assets.supernova.io/design-systems/489281/083e416c-02c4-4ee6-a11d-c72031a3ddb7.png)  
Upload message NL  
![Upload message NL](https://studio-assets.supernova.io/design-systems/489281/18581392-921c-4a42-ac6d-67c6e3fe30e3.png)  
Upload message NL  
![Upload message EN](https://studio-assets.supernova.io/design-systems/489281/58161de6-03f8-49e1-822d-a8aa627bcd6b.png)  
Upload message EN  


---

During saving, disable all input fields and display a loading button to prevent errors to be made.

  
![personal info/edit/v1](https://studio-assets.supernova.io/design-systems/489281/76e595ba-1929-476f-9ef0-e76463ae5f0a.png)  
personal info/edit/v1  
