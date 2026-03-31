
# Time

---

## **Time notation in EU**

The European Committee for Standardization (CEN) and CENELEC have approved [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) as [EN](https://en.wikipedia.org/wiki/EN_28601) [28601](https://en.wikipedia.org/wiki/EN_28601), now known as EN ISO 8601. This standard is mandatory for all member states of CEN and CENELEC to adopt as their national standard without making any changes to it.

```plain  
hh   = two digits of hour (00 through 23) (am/pm NOT allowed) 
mm   = two digits of minute (00 through 59) 
ss   = two digits of second (00 through 59) 
s    = one or more digits representing a decimal fraction of a second 
TZD  = time zone designator (Z or +hh:mm or -hh:mm)  
```

Digits, fractions and time zone in ISO 8601 format
 

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 |  
| --- | --- | --- | --- | --- | --- | --- |  
| **Description** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
| Seperators | `(:)`<br>`(.)` | `(:)`<br>`(.)` | `(:)`<br>`(.)` | `(:)`<br>`(.)` | `(:)`<br>`(.)` | `(:)`<br>`(.)` |  
| Numeric format | 11:59 PM<br>11.59 PM<br>  | 23:59<br>23.59 | 23:59 Uhr<br>23.59 Uhr | 23:59<br>23.59 | Kl 23:59 | Kl 23:59 |  


  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 |  
| --- | --- | --- | --- | --- | --- | --- |  
| **Date terms** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
|   | second/seconds | sekund/sekunder | seconde/secondes | sekunti/sekuntia | sekund/sekunder | sekund/sekunder |  
|   | minute/minutes | minut/minutter | minuut/minuten | minuutti/minuuttia | minutt/minutter | minut/minuter |  
|   | hour/hours | time/timer | uur/uren | tunti/tuntia | time/timer | timme/timmar |  


 
 
 
 

## **Time format**

Display time in a 24&hyphen;hour format without seconds or milliseconds for unnecessary precision. Scandinavian countries use this input and output format.
 
**A few recommended test cases to try** **on time inputs**

- 9 &hyphen;> 09:00

- 09 &hyphen;> 09:00

- 915 &hyphen;> 09:15

- 0915 &hyphen;> 09:15

- 1234 &hyphen;> 12:34

- 12345 &hyphen;> error

- 9:15 &hyphen;> 09:15

- 91:5 &hyphen;> error

- 1915 &hyphen;> 19:15

- 9115 &hyphen;> error

- 19:15 &hyphen;> 19:15

- 1:915 &hyphen;> error

- 191:5 &hyphen;> error

- 19:59 &hyphen;> 19:59

- 19:60 &hyphen;> error

- 23:01 &hyphen;> 23:01

- 24:01 &hyphen;> error

- (empty) &hyphen;> error

- a &hyphen;> error

- 9a &hyphen;> error

- a9 &hyphen;> error

- 9am &hyphen;> error

- 9pm &hyphen;> error

- 09:00Z &hyphen;> error

- 09:00 UTC &hyphen;> error

- +9 &hyphen;> error

- +09:00 &hyphen;> error

- 9h59 &hyphen;> error

- 9h59m &hyphen;> error

Repeat the test cases above with "." as separator as well.
 
**The following time inputs should result in an error**

- hh > 24

- mm > 59

- Any input < 0

- Any input > 4 ciphers or > 5 characters

- Any input with non&hyphen;numeric characters, except for the optional separators ":" and "."

- Empty input

 
 
 

## **Time zone**

Display dates and times in the user's time zone and use the HTML "time" tag to specify a specific timezone, for example, UTC.
 
Including the "datetime" attribute in your code allows you to add detailed time and timezone information. Moreover, you can customise the "title" attribute to make it more user&hyphen;friendly, such as "2023&hyphen;12&hyphen;25 00:00 GMT" or "Midnight, Christmas day". When users hover over or tap on this information, it will be visible to them.
 
**Example**

```html  
<p>Santa Claus will arrive on <time datetime="2023-12-25 00:00Z" title="2023-12-25">Christmas Day</time>.</p>  
```


 
 
 

## **Relative time and dates**

Displaying date and time in a relative format is more useful to users. For instance, showing "Tomorrow" instead of "23&hyphen;04&hyphen;25" makes it easier for users to understand that an invoice is due tomorrow.
 
This technique can be combined with increased details such as "May 1st" or "January 1st, 2018" for dates further in the future.
 
Another option is to show the relative time until the event, like "1 day left" or "30 days left". Both techniques can combine with the HTML time tag for date information on mouseover or tap.

## Related content

  
[Formatting dates and times in data](https://www.gov.uk/government/publications/open-standards-for-government/date-times-and-time-stamps-standard)  
  
[Numbers  (International Language Environments Guide) ](https://docs.oracle.com/cd/E19455-01/806-0169/overview-8/index.html)  
  
[Date and Time Formats](https://www.w3.org/TR/NOTE-datetime)  
  
