
# Page structure

YDS created tips to help you design more accessible content for people with accessibility needs.

---

## **Why use HTML and WAI&hyphen;ARIA?**

**HTML5** introduces semantic elements like `<nav>`, `<header>`, and `<footer>`, which enhance accessibility by providing built&hyphen;in roles without the need for ARIA attributes.
 
**WAI&hyphen;ARIA**, which stands for Web Accessibility Initiative &hyphen; Accessible Rich Internet Applications, complements HTML5 by providing a more comprehensive set of roles, states, and properties. WAI&hyphen;ARIA allows you to create accessible web content with advanced user interface controls and dynamic content that may not be achievable with HTML5 alone. 
 
By combining the strengths of HTML5 and WAI&hyphen;ARIA, you can ensure a more inclusive web experience for all users, especially those relying on assistive technologies like screen readers.

  
| Column 1 | Column 2 |  
| --- | --- |  
| **Content** | **Description** |  
| **Page regions** | Identify and label different areas of web pages using HTML5 and WAI&hyphen;ARIA. |  
| **Label regions** | Identify and label different areas of web pages using HTML5 and WAI&hyphen;ARIA. |  
| **Headings** | Use headings to organize content logically and show its importance. |  
| **Content** | Organize content in a way that makes it easy to understand and navigate. |  


> Some extra info:  
> **Key takeaways on the benefits**

✅ Simplify content discovery for cognitive and learning needs
✅ Direct access to important content and sections for screen reader users
✅ Enhance navigation for keyboard users
✅ Focus on main content for software&hyphen;dependent users
✅ Provide orientation cues for those with visual impairments
✅ Improve functionality for mobile web users
✅ Support jumping to specific page sections using browser plugins
✅ Boost search result indexing for better SEO

## **Page regions**

To identify a web page by a web browser and assistive technologies, mark up different page regions as follows:

  
**Header**  
Use HTML5 `<header>` element to define the top region of a web page, containing site&hyphen;wide information like the logo, search function, and navigation options.  
```html  
<header>   
    <img src="/images/logo.png" alt="Visma."> 
</header>  
```  
> Some extra info:  
> **Note:** `<header>` nested inside `<article>` and `<section>` elements won’t be associated with article nor section. This means it won't receive the WAI&hyphen;ARIA banner role or have special behaviour in assistive technologies.  
  
**Footer**  
Use HTML5 `<footer>` element to define the bottom region of a web page, containing site&hyphen;wide information like copyright information, privacy statements, or disclaimers  
```html  
<footer>
  <p>&copy; 2024 Visma</p>
</footer>  
```  
> Some extra info:  
> **Note:** `<footer>` nested inside `<article>` and `<section>` elements won’t be associated with article nor section. This means it won't receive the WAI&hyphen;ARIA banner role or have special behaviour in assistive technologies.  
  
**Nav**  
Use the HTML5 `<nav>` element to mark up a navigation menu on a web page. You can have multiple navigation menus on a page and label each of them for identification purposes.  
```html  
<nav aria-label="Main">
</nav>
  <nav aria-labelledby="regionheading">
    <h2 id="regionheading">Title</h2>
</nav>  
```  
  
**Main**  
Use the HTML5 `<main>` element to identify the main content region of a web page.  
```html  
<main>
  <h1>This is main section!</h1>
</main>  
```  
  
**Aside**  
Use the HTML5 `<aside>` element to identify regions that support the main content.  
```html  
<aside>
  <h3>Related Articles</h3>
</aside>  
```  
  
**WAI&hyphen;Aria**  
Use HTML5 elements, and WAI&hyphen;ARIA roles as fall backs, for maximum compatibility with web browsers and assistive technologies that not yet support HTML5.  
  
[Page Regions](https://www.w3.org/WAI/tutorials/page-structure/regions/#accessupport), Accessibility resources free online from the international standards organization: W3C Web Accessibility Initiative (WAI).  
  
[Page Regions](https://www.w3.org/WAI/tutorials/page-structure/regions/#accessupport-html4), Accessibility resources free online from the international standards organization: W3C Web Accessibility Initiative (WAI).  
  
  


![Img](https://studio-assets.supernova.io/design-systems/489281/56722f84-3331-4312-8663-c465a6020de3.png)

**Techniques**

- [ARIA11: Using ARIA landmarks to identify regions of a page](https://www.w3.org/TR/WCAG20-TECHS/ARIA11)

 
 
 

## **Labelling regions**

To distinguish two&hyphen;page regions of the same type, such as main&hyphen;nav and sub&hyphen;nav menus, use a `<nav>` element on the same page. This will make it easier to identify different sections of your page.
 
You can also change the default identification of page regions by using labels. For instance, use advertisement to identify a `<aside>`** **region. Unique regions like `<main>` do not need labels.

![Img](https://studio-assets.supernova.io/design-systems/489281/e6e28212-e1a7-451a-b10e-9dcfd63d3da9.png)

**Aria&hyphen;labelledby**

To label a region, use aria&hyphen;labelledby attribute with the ID of an existing element. The content of that element will serve as the label. Keep the labels short and descriptive. If there's a heading in the region, you can use it as the label.

```html  
<nav aria-labelledby="regionheading">
  <h2 id="regionheading">On this Page</h2>
</nav>  
```

**Aria&hyphen;label**

Consider using the WAI&hyphen;ARIA aria&hyphen;label attribute to label the region if the label should not be visible on the page.

```html  
<nav aria-label="Main">
</nav>  
```

**Techniques**

- [ARIA11: Using ARIA landmarks to identify regions of a page](https://www.w3.org/TR/WCAG20-TECHS/ARIA11)

- [H69: Providing heading elements at the beginning of each section of content](https://www.w3.org/TR/WCAG20-TECHS/H69)

## Semantic heading tags

Use heading tags (h&hyphen;tags) to define the structure and hierarchy of headings and subheadings on a page. With clear and organized headings, users can easily navigate through your content. Headings also enable in&hyphen;page navigation, which allows users to jump directly to the section of the page they need.

- Use `aria&hyphen;labelledby`** **to associate headings with their regions. Visible headings make regions easy to identify for all users.

- Represent a different level of importance, with `<h1>` being the highest level (main heading) and `<h6>` being the lowest level (subheading).

- Provide a clear outline of the content and help search engines and assistive technologies understand the organization of the information on a page.

 
**What is the difference between h&hyphen;tags and styling?**

- Styling refers to the visual presentation of elements on a webpage using CSS (Cascading Style Sheets).

- While H&hyphen;tags define the structure and hierarchy of headings, styling allows you to customise the appearance of these headings, such as changing the font size, colour, spacing, and other visual properties.

- Styling does not alter the semantic meaning of the content but enhances its visual appeal and user experience.

 
**Techniques:**

- [ARIA12: Using role=heading to identify headings](https://www.w3.org/TR/WCAG20-TECHS/ARIA12)

- [G130: Providing descriptive headings](https://www.w3.org/TR/WCAG20-TECHS/G130)

- [G141: Organizing a page using headings](https://www.w3.org/TR/WCAG20-TECHS/G141)

- [H42: Using h1&hyphen;h6 to identify headings](https://www.w3.org/TR/WCAG20-TECHS/H42)

- [H69: Providing heading elements at the beginning of each section of content](https://www.w3.org/TR/WCAG20-TECHS/H69)

- [H80: Identifying the purpose of a link using link text combined with the preceding heading element](https://www.w3.org/TR/WCAG20-TECHS/H80)

- [PDF9: Providing headings by marking content with heading tags in PDF documents](https://www.w3.org/TR/WCAG20-TECHS/PDF9)

## Related content

  
[Content Structure](https://www.w3.org/WAI/tutorials/page-structure/content/), Accessibility resources free online from the international standards organization: W3C Web Accessibility Initiative (WAI).  
  
