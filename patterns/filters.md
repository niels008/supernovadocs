
# Filters

---

## When to use

- To help users find specific items in a long list or a dense data table

- When content has multiple attributes that users might want to combine to narrow their search (e.g., status, category, and date).

### Main Filter Bar

### **Placement:** 

### The filter bar is always placed directly above the content it filters.

**Composition:**

- A **Search field** is placed on the far left.

- **Filter Buttons** (as dropdowns) are placed to the right of the search.

- An **"All Filters" button** appears on the far right if there are more than 3&hyphen;5 filters.

- Once the dropdowns transition from one line to multiple lines, the button **All filters** should appear (instead of the moving the dropdown below the buttons should stay in one line).

  
![scroll multiple tasks](https://studio-assets.supernova.io/design-systems/489281/8d96d635-cbf6-4d31-bfa8-68fff7a87223.png)  
scroll multiple tasks  


**Search Field:**

- **Live Search:** Search should ideally be live, filtering content immediately as the user types. If this is not performant, use a search button.

- **Width:** The width is dynamic but should be between a minimum of **256px** and a maximum of **512px**.

  
![Filter - Filtered period](https://studio-assets.supernova.io/design-systems/489281/1f590245-673c-4064-be96-d4c830534d36.png)  
Filter - Filtered period  


### Filter Dropdowns

**Trigger** 

Clicking a filter button opens a dropdown panel.

**Content**

- **Single&hyphen;select:** Uses **radio buttons**.

- **Multi&hyphen;select:** Uses **checkboxes**.

- **Scrollbar:** If there are more than &tilde;10 options, a scrollbar appears inside the dropdown.

**"Show Results" Button** 

A primary button labeled "Bekijk resultaten" ("Show results") is always present at the bottom. It fills the width of the dropdown and is always enabled.

**Applying Filters** 

The filter is applied when the user clicks "Show results" or clicks anywhere outside the dropdown.

  
![boolean selector filter dropdown](https://studio-assets.supernova.io/design-systems/489281/ca7ac15d-b9e4-4bb8-8a43-5bf45020e30c.png)  
boolean selector filter dropdown  


  
![multiselector filter dropdown](https://studio-assets.supernova.io/design-systems/489281/462949d9-bde6-4f50-9faa-a4d94274d0fe.png)  
multiselector filter dropdown  


### Active Filters (Pills)

- **Appearance:** When a filter is active, a new row appears below the filter bar, labeled **"Filters:"**.

- **Pills:** Each active filter option is displayed as a light blue **pill** with a cancel (`x`) icon.

- **Removing a Filter:** Clicking a pill removes that specific filter and immediately refreshes the content.

- **Clear All:** A text button labeled **"Filter(s) wissen" ("Clear filter(s)")** appears to the right of the pills. It removes all active filters *except* for Search and Date Period selections.

  
![Active filter focused](https://studio-assets.supernova.io/design-systems/489281/04b51b06-c453-417b-8f14-646ea1fb44a0.png)  
Active filter focused  


  
![Badge / labels implementation](https://studio-assets.supernova.io/design-systems/489281/dd4347f4-f5fd-4d5d-a2c0-234c4c399244.png)  
Badge / labels implementation  


  
![Clear filter button states](https://studio-assets.supernova.io/design-systems/489281/4aa86706-7be3-431f-acf4-2dc30ca1dcab.png)  
Clear filter button states  


### Responsive Design

- As the screen narrows, filters are hidden from **right to left**, and the **"Alle filters" button** appears (the filter dropdowns should not show in two lines but show a button for **“all filters”**).

- The spacing between elements is dynamic (`16px`) to ensure the filter bar always fits the width of the container below it.

## Related components

The filter is made out of multiple child components. Below we will link towards these components.

  
[Search field](#)  
  
[Dropdown](#)  
  
[Badge](#)  
  
[Drawer](#)  
  
