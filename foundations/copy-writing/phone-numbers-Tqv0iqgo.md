
# Phone numbers

---

## Phone input

When entering phone numbers, flexibility is key. Users often copy&hyphen;paste from different sources or use varying spacing habits. Input fields should be permissive, accepting common separators (spaces, hyphens, dots, parentheses) and stripping them for validation.

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 |  
| --- | --- | --- | --- | --- |  
| **Description** | **Comments** | **🇺🇸 US** | **🇳🇱 NL** | **🇧🇪 BE** |  
| **Country Code** | Pre&hyphen;fill the country code based on the user's locale, but allow changes. | `+1` | `+31` | `+32` |  
| **Area/Mobile Code** | Mobile and landline lengths vary. US area codes are 3 digits. NL mobile prefixes are `06`. | `(555)` | `06` | `0470` |  
| **Separators** | Users may use hyphens, periods, or spaces. All should be accepted during input. | `555&hyphen;0123`<br>
<br>`555 0123` | `12345678`<br>
<br>`12 34 56 78` | `12.34.56`<br>
<br>`12/34.56` |  


## Phone display

Standard format by country:

- Prefer **International Format** (E.164) for cross&hyphen;border contexts.

- Use **National Format** for strictly local contexts to improve readability.

- Group digits to reduce cognitive load (typically chunks of 2, 3, or 4).

- For links, always use the `tel:` protocol with the full international format.

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 |  
| --- | --- | --- | --- | --- |  
| **Description** | **Comments** | **🇺🇸 US** | **🇳🇱 NL** | **🇧🇪 BE** |  
| **International** | The standard for data portability. Starts with `+`, followed by country code. Leading zeros from the area code are dropped. | `+1 555 555 0100`<br> | `+31 6 12345678`<br> | `+32 470 12 34 56`<br> |  
| **National** | Used when the audience is within the same country. Keeps the leading zero. | `(555) 555&hyphen;0100`<br> | `06 12345678`<br>
 | `0470 12 34 56`<br>
 |  
| **Grouping** | US favors 3&hyphen;3&hyphen;4. Europe varies but often uses pairs or space&hyphen;separated blocks. | `555&hyphen;555&hyphen;0100`<br> | `06 12345678`<br>
 | `0470 12 34 56`<br>
 |  


## Related content

  
[Recommendation E.164](https://www.itu.int/rec/T-REC-E.164/)  
  
[Google parcer and validation &hyphen; libphonenumber ](https://github.com/google/libphonenumber)  
  
