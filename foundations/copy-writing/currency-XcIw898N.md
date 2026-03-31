
# Currency

---

## Currency input

When entering currency amounts, it's best to support local formats and ignore non&hyphen;numerical characters instead of generating errors. Thousands separators are typically not required during input but can be auto&hyphen;formatted.

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 |  
| --- | --- | --- | --- | --- |  
| Description | Comments | 🇬🇧 GB / 🇺🇸 US | 🇳🇱 NL | 🇧🇪 BE |  
| **Decimal separators** | The UK and the US use the dot `.` as the decimal separator. NL and BE use the comma `,`. | `10.50` | `10,50` | `10,50`<br> |  
| **Negative amounts** | Negative signs usually precede the currency symbol or value.<br> | `&hyphen;50.00` | `&hyphen;50,00` | `&hyphen;50,00` |  
| **Currency Symbol** | While display formats vary, input fields should pre&hyphen;fill or auto&hyphen;detect the symbol to reduce user error. | `$ 100`<br> | `€ 100` | `€ 100` |  


## Currency display

Standard format by country:

- Use the official currency symbol (glyph) or ISO code.

- Always display **2 decimal places**, even for whole numbers.

- Use thousand separators for read&hyphen;only numbers to improve readability.

- Use a **non&hyphen;breaking space** between the symbol and amount where applicable.

- Negative amounts should be clear, using a minus sign `&hyphen;` before the symbol or amount.

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 |  
| --- | --- | --- | --- | --- |  
| **Description** | **Comments** | **🇬🇧 GB / 🇺🇸 US** | **🇳🇱 NL** | **🇧🇪 BE** |  
| **Symbol Placement** | The UK/US place the symbol to the left. NL places it left with a space. Some EU locales place it to the right. | `£1,234.56`<br>
<br>`$1,234.56` | `€ 1.234,56`<br> | `€ 1.234,56`<br>
<br> |  
| **Decimal / Thousand** | US/UK switch the usage of dots and commas compared to most of Europe. | `1,234.56`<br>
 | `1.234,56`<br> | `1.234,56`<br>
 |  
| **Large amounts** | Consistent grouping is vital for financial data. | `4,234,567.00`<br> | `4.234.567,00`<br> | `4.234.567,00`<br> |  
| **Negative values** | Colors should accompany the format to signal debt or deduction. | `&hyphen;$50.00`<br>
<br>`($50.00)` | `&hyphen; € 50,00` | `&hyphen; € 50,00` |  
