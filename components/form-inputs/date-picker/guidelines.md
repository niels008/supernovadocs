
# Guidelines

---

### **Definition**

A Date Picker (or Date Chooser) is a component used to select, edit, or display date&hyphen;related information. It can function as an expandable calendar dialog triggered by a text input, or as a calendar that is always visible. Date Pickers support both mouse/touch and keyboard input.


---

### **Usage**

Use a Date Picker when:

- The user needs to **view date&hyphen;related information**.

- The user needs to **select a date**.

- The user needs to **edit a date**.

---

### **Do’s**

- Use a **clear and concise label** describing the purpose of the date input (e.g., “Event Date”, “Reservation Date”).

- Set the **current date** as the default in the Date Picker for tasks that occur today.

- Allow users to **select a range of dates** when the application requires it.

- Allow users to **navigate between months and years** in the calendar view.

- Provide a **clear date selection option**, such as a Today button or a Delete/Clear button if applicable.

- Provide **clear error messages** for invalid date inputs.

- Add **instructions or tooltips** to explain how the Date Picker works and what formats are accepted.

- Allow date entry through both **keyboard input** and the **calendar GUI**.

- Deactivate and visually dim dates that **cannot be selected**.

- Allow leaving a date empty or deleting a selected date if the application permits it (e.g., removing reminders).

- Support **shortcut formats** for frequent tasks (e.g., “t” for today, “1 Feb” for February 1st) with **real&hyphen;time feedback** on the selected date.

- Provide **step controls** (+/&hyphen;) for stepping up or down by a day if date entry is common.

- Use the **safest and most secure default value**.


### **Don’t**

- Use the American date format (MM/DD/YY). Instead, use **DD/MM/YY** or the locale&hyphen;appropriate format.

- Start weeks on Sunday; for Visma users, weeks should start on **Monday**.

- Use magic dates (e.g., January 1, 1900) or far&hyphen;future dates as placeholders.

- Rely on third&hyphen;party components that misinterpret short date forms (e.g., “10.9.14” interpreted as year 14 instead of 2014).

- Overload the user with unnecessary instructions or tooltips that clutter the interface.

---


**Behavior and UI Guidelines**

- Follow **locale&hyphen;specific date and time formats** (See Date formatting for this)

- Provide **real&hyphen;time feedback** if supporting shortcut formats or incremental changes.

- The calendar should allow selection by **clicking** or **keyboard navigation**.

- Users should be able to navigate **months and years**, and return to **today** quickly.

- Disabled elements should be visually distinct.

- Users can delete or clear a date if permitted.

- Input validation should give immediate feedback if the entered date is invalid.




---

### **Accessibility**

**Labels and Helper Text:**

- The input field should have a **clear accessibility label** and match the placeholder text when empty.

- Helper text should specify the **expected date format** and act as a description for the field.

- Remove optional Clear/Delete buttons if not required to reduce tab stops for keyboard users.

- Ensure dates meet **contrast requirements of 4.5:1** against the background.



**Keyboard Support:**

- **Space / Enter** on the date picker button opens the calendar and moves focus to the selected date (or today if none selected).

- **ESC** closes the calendar and returns focus to the calendar icon.

- **Tab / Shift+Tab** moves focus through the calendar grid following ARIA grid patterns. Focus wraps around when reaching the first or last element.

- The **calendar icon** should be the exclusive entry point for optional interaction, improving efficiency for screen reader and keyboard users.

**Examples for accessibility**

  
![Datepicker](https://studio-assets.supernova.io/design-systems/489281/61d4eef2-9910-49d6-bfe5-ba0820014a19.png)  
Datepicker  
![Datepicker english today](https://studio-assets.supernova.io/design-systems/489281/efdf46de-0f95-4012-aafb-cc1f776d5668.png)  
Datepicker english today  
![datepicker label example](https://studio-assets.supernova.io/design-systems/489281/6372c8ca-25a1-4037-a61f-59fefba92bb8.png)  
datepicker label example  





---




### **Date Formatting**

- Use **full locale&hyphen;specific date format** for display.

- Use **relative dates** for near&hyphen;future or recent past dates.

- Avoid unnecessary precision (omit time unless relevant).

- Consider omitting the year when obvious.

- Use **month names** instead of numbers for clarity (e.g., “Mar 26” instead of “26/03”).

  
| Column 1 | Column 2 | Column 3 |  
| --- | --- | --- |  
| Category | English (UK) | Dutch |  
| **Standard Date Format** | `dd/mm/yyyy` | `dd&hyphen;mm&hyphen;jjjj` |  
| **Long Date Format** | `10 September 2014` | `10 september 2014` |  
| **Months** | January | januari |  
|  | February | februari |  
|  | March | maart |  
|  | April | april |  
|  | May | mei |  
|  | June | juni |  
|  | July | juli |  
|  | August | augustus |  
|  | September | september |  
|  | October | oktober |  
|  | November | november |  
|  | December | december |  
| **Short Months** | Jan | jan |  
|  | Feb | feb |  
|  | Mar | mrt |  
|  | Apr | apr |  
|  | May | mei |  
|  | Jun | jun |  
|  | Jul | jul |  
|  | Aug | aug |  
|  | Sep | sep |  
|  | Oct | okt |  
|  | Nov | nov |  
|  | Dec | dec |  
| **Week Days** | Monday | maandag |  
|  | Tuesday | dinsdag |  
|  | Wednesday | woensdag |  
|  | Thursday | donderdag |  
|  | Friday | vrijdag |  
|  | Saturday | zaterdag |  
|  | Sunday | zondag |  
| **Short Week Days** | Mon | ma |  
|  | Tue | di |  
|  | Wed | wo |  
|  | Thu | do |  
|  | Fri | vr |  
|  | Sat | za |  
|  | Sun | zo |  
| **Date Terms** | seconds/second | seconde/seconden |  
|  | minutes/minute | minuut/minuten |  
|  | hours/hour | uur/uren |  
|  | days/day | dag/dagen |  
|  | months/month | maand/maanden |  
|  | years/year | jaar/jaren |  


### **Web Specific**

- Use HTML5 <input type="date"> for native browser support.

- Transform input into full locale&hyphen;specific format on submission.

---

### **Developer Notes**

- Follow **ARIA grid patterns** for calendar navigation.

- Provide **live feedback** for shortcut entry and incremental changes.

- Test for **screen reader compatibility** with tab order, focus movement, and labels.

---