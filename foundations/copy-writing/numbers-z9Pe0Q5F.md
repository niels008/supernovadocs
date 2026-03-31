
# Numbers

---

## **Number input**

When entering numbers, it's best to support these formats and ignore nonsensical characters instead of generating errors. No thousand separators are used.

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 | Column 8 |  
| --- | --- | --- | --- | --- | --- | --- | --- |  
| **Description** | **Comments** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
| Decimal separators | The U.K. and the U.S. are two of the few countries in the world that use a period to indicate the decimal place. Many other countries use a comma instead. | `(.)` | `(,)`<br> | `(,)`<br> | `(,)`<br> | `(,)`<br> | `(,)` |  
| Decimal separator examples |   | 350.00<br>  | 350,00 | 350,00 | 350,00 | 350,00 | 350,00 |  
| Percentage | Percentages can be expressed in various formats such as 95%, 95 %, 95 pct, 0.95, and %95.<br>Therefore, it is not safe to assume that the percent sign will always be used consistently. | 95%<br>95 %<br>`(non&hyphen;breaking)` or<br>space
`(spc)` | 95 %<br> <br>`(spc)` | 95 %<br> <br>`(spc)` | 95 %<br> <br>**(**`spc)` | 95 %<br> <br>`(spc)` | 95 %<br> <br>`(spc)` |  


 
 
 

## **Number display**

Standard format by country:

- Use an official decimal separator

- Use the standard number of decimals and 0 added if needed

- Use thousand separators for read&hyphen;only numbers

- Use `non&hyphen;breaking` space for thousands in [whole numbers](https://wikis.ec.europa.eu/display/WEBGUIDE/07.+Dates%2C+numbers+and+symbols) (not a comma)

- Group decimals in a single block: 152 231.324567

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 | Column 8 |  
| --- | --- | --- | --- | --- | --- | --- | --- |  
| **Description** | **Comments** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
| Thousand separators group digits of large numbers into three&hyphen;digit groups, making it easy to estimate their order of magnitude in thousands, millions, billions, or other large units at a glance. | The UK and US use commas to separate groups of thousands, while other countries use periods or thin spaces. | `(.)`<br>`(,)`<br>`(thin space)` | `(,)`<br>`(space)`<br>`(thin space)` | `(,)`<br>`(space)`<br>`(thin space)` | `(,)`<br>`(space)`<br>`(thin space)` | `(.)`<br>`(,)`<br>`(thin space)` | `(,)`<br>`(space)`<br>`(thin space)` |  
| Decimal separator examples |   | 350,00 | 350,00 | 350,00 | 350,00 | 350,00 | 350,00 |  
| Large number |   | 4,294,967,295.00<br>
`(,)` + `(.)` | 4 294 967 295,000<br>
`(space)` + `(,)` | 4 294 967 295,00<br>
`(space)`** **+ `(,)` | 4 294 967 295,000<br>
`(space)` + `(,)` | 4.294.967.295,000<br>
`(.) `+` (,)` | 4 294 967 295,000<br>
`(space)` + `(,)` |  
| Percentage | When writing numbers and percentage signs, English style guides recommend omitting any space between them.<br> <br>However, the [International System of Units](https://en.wikipedia.org/wiki/International_System_of_Units) and [ISO 31&hyphen;0](https://en.wikipedia.org/wiki/ISO_31-0) standard recommend including a space, which is consistent with the common practice of using a non&hyphen;breaking space between a numerical value and its corresponding unit of measurement. | 95%<br>95 %<br> <br>`(non&hyphen;breaking)` or<br>`(space)`<br>  | 95 %<br> <br> <br>`(space)` | 95 %<br> <br> <br>`(space)` | 95 %<br> <br> <br>`(space)` | 95 %<br> <br> <br>`(space)` | 95 %<br> <br> <br>`(space)` |  


 

## Number format

  
**Parsing**  
- All spaces are stripped from the input  
- One of either (.) or (,) is fine  
- More than one of (,) or (.) triggers a validation error  
- Any number before (,) or (.) is treated as the whole number  
- Any number after , or . is treated as the decimal value  
- (,) or (.) are optional  
- If there is no value for the decimal part, the decimal value is 0 (e.g. 1. or 1 are both 1.00)  
- Minus signs must be the first character if used, and triggers an error otherwise  
- Plus signs must be the first character if used, and triggers an error otherwise  
- The only allowed characters are (0&hyphen;9) (,) (.) (+) (&hyphen;) or (space)  
- Using any other characters triggers an error  
  
**Inputs**  
**A few recommended test cases to try when working with numerical inputs**  
- 1 &hyphen;> 1.0  
- 1.0 &hyphen;> 1.0  
- 1,0 &hyphen;> 1.0  
- 1000 &hyphen;> 1,000.00  
- 1000.0 &hyphen;> 1,000.00  
- 1000,0 &hyphen;> 10,000.00  
- 1,000 &hyphen;> 1,000.00  
- 1.000 &hyphen;> 1.000  
- 1 000 &hyphen;> 1,000.00  
- 1,000.0 &hyphen;> 1,000.00  
- 1.000,0 &hyphen;> 1.0000  
- 1 000.0 &hyphen;> 1,000.00  
- 1 000,0 &hyphen;> 10,000.00  
 
 
**The following numbers should result in an error**  
- 1.000,0 &hyphen;> error  
- 1,.0 &hyphen;> error  
- 1,,0 &hyphen;> error  
- 1..0 &hyphen;> error  
- 1.,0 &hyphen;> error  
 
 
**Other border cases**  
- 0 &hyphen;> 0 Expected: 0.00  
- 0,0 &hyphen;> 0,0 Expected: 0.00  
- ,1 &hyphen;> ,1 Expected format of type n.nn  
- .1 &hyphen;> .1 Expected format of type n.nn, triggers validation error when saving  
- 1,,0 &hyphen;> 1,0.00 Expected: error  
- 1..0 &hyphen;> 1.00 Expected: error  
- 1,0,0.0 &hyphen;> 10,0.00  
- 1 0 0.0 &hyphen;> 1 0 0.00 Triggers validation error  
- 1(space) &hyphen;> 1 .00 Triggers validation error  
- 1,(space) &hyphen;> 1 .00 Triggers validation error, 1.(space) works as expected  
- 1e2 &hyphen;> 1e2.00 Triggers validation error  
- 1.e2 &hyphen;> 1.e2 Saved as 100.00, also  
- 1.0e2 &hyphen;> 1.0e2 Saved as 100.00  
- 1.0e&hyphen;2 &hyphen;> 1.0e2 Minus sign is silently stripped, same behaviour for e.g. 1000.0e&hyphen;2  
- 1.0e+2 &hyphen;> 1.0e2 Plus sign is silently stripped, expected error  
- 1.0e7 &hyphen;> 1.0e7 Doesn't trigger validation error, 10 000 000.00 can't be saved when edited  


## Related content

  
[CLDR Survey Tool](https://st.unicode.org/cldr-apps/v#/no/Number_Formatting_Patterns/)  
  
[Decimal separator &hyphen; Wikipedia](https://en.wikipedia.org/wiki/Decimal_separator#Examples_of_use)  
  
[![Europa Web Guide](https://commission.europa.eu/profiles/contrib/ewcms/modules/ewcms_seo/assets/images/ec-socialmedia-fallback.png)](https://commission.europa.eu/resources/europa-web-guide_en)  
Europa Web Guide, Rules and guidelines that apply to European Commission websites, covering editorial, legal, technical, visual and contractual aspects.  
  
[Decimal and Thousands Separators (International Language Environments Guide) ](https://docs.oracle.com/cd/E19455-01/806-0169/overview-9/index.html)  
  
