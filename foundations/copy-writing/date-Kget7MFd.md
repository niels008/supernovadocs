
# Date

---

## **Date notation in EU**

The European Committee for Standardization (CEN) and CENELEC have approved [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) as [EN](https://en.wikipedia.org/wiki/EN_28601) [28601](https://en.wikipedia.org/wiki/EN_28601), now known as EN ISO 8601. This standard is mandatory for all member states of CEN and CENELEC to adopt as their national standard without making any changes to it.

```plain  
YYYY = four-digit year 
MM   = two-digit month (01=January, etc.) 
DD   = two-digit day of month (01 through 31)  
```

ISO 8601 Format
 
 
 

## **Date input**

Support a wide range of date and time formats for input, including colloquial expressions, to avoid errors. A Norwegian user should be allowed to use 6.9, 6.9.23, 06.09, 06/9 or 6&hyphen;9&hyphen;2023 as valid input for September 10th 2023 (10.09.2023). The output should be correct.

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 | Column 8 |  
| --- | --- | --- | --- | --- | --- | --- | --- |  
| **Description** | **Comments** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
| Seperators |   | **(/)**<br>**(&hyphen;)**<br>**(.)** | **(/)**<br>**(.)** | **(&hyphen;)**<br>**(space)** | **(.)**<br>**(space)** | **(.)**<br>**(/)**<br>  | **(&hyphen;)**<br>**(/)** |  
| International standard format |   | yyyy/mm/dd<br>yyyy&hyphen;mm&hyphen;dd<br>yyyy.mm.dd | dd/mm/yyyy<br>dd.mm.yyyy | dd&hyphen;mm&hyphen;yyyy<br>dd mm yyyy<br>  | dd.mm.yyyy<br>dd mm yyyy | dd.mm.yy<br>dd/mm/yy | yyyy&hyphen;mm&hyphen;dd<br>yyyy/mm/dd |  
| Input format canonical |   | 2023/09/10 | 10.09.2023 | 10&hyphen;09&hyphen;2023 | 10.9.2023 | 10.09.23 | 230910 |  
| Other<br>format | In a date picker, prioritise inputs above that are more common. At year&hyphen;end, interpret input as next year if the month differs significantly.<br> <br>For example, if the current date is 2023&hyphen;12&hyphen;31 and the input is 0101, it's more likely to be 2024&hyphen;01&hyphen;01 than 2023&hyphen;01&hyphen;01. | Sept<br>September 10<br>September 10, 2023<br>Saturday, September 10, 2023 | 10. september 2023<br>10.sep.2023<br>10.sep.23<br>Lørdag, den 10. september 2023 | zaterdag 10 september 2023<br>zaterdag 06&hyphen;09&hyphen;2023 | 10.syyskuu 2023 | 10 september 2023<br>  | 10 september 2023 |  
| Current year implicit |   | 10/09<br>10 Sep | 10. sep.<br>10/09 | 10&hyphen;9<br>10 sep | 10.9. | 10/9<br>10 sep |   |  
| Current year and month implicit | Support for this is not as common as the inputs mentioned above, and therefore has a lower priority. | 10 | 10 | 10 | 10 | 10 | 10 |  


 
 
 
 

## **Relative dates**

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 |  
| --- | --- | --- | --- | --- | --- | --- |  
| **Context** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
|   | today | i dag | vandaag | tänään | i dag | i dag |  
|   | tomorrow | i morgen | morgen | huomenna | i morgen | i morgon |  
|   | yesterday | i går | gisteren | eilen | i går | i går |  
|   | in x days | om x dage | over x dagen | x päivän kuluttua | om x dager | om x dagar |  
|   | in x months | om x måneder | over x maanden | x kuukauden kuluttua | om x måneder | om x månader |  
|   | next week | næste uge | volgende week | ensi viikolla | neste uke | nästa vecka |  
|   | last week | sidste uge | vorige week | viime viikolla | forrige uke | förra veckan |  
|   | x days ago | for x dage siden | x dagen geleden | x päivää sitten | x dager siden | x dagar sen |  
|   | x months ago | for x måneder siden | x maanden geleden | x kuukautta sitten | x måneder siden | x månader sen |  
|   | next year | næste år | volgend jaar | ensi vuonna | neste år | nästa år |  
|   | last year | sidste år | vorig jaar | viime vuonna | i fjor | i fjol |  


 

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 |  
| --- | --- | --- | --- | --- | --- | --- |  
| **Months** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
|   | January | januar | januari | tammikuu | januar | januari |  
|   | February | februar | februari | helmikuu | februar | februari |  
|   | March | marts | maart | maaliskuu | mars | mars |  
|   | April | april | april | huhtikuu | april | april |  
|   | May | maj | mei | toukokuuta | mai | maj |  
|   | June | juni | juni | kesäkuu | juni | juni |  
|   | July | juli | juli | heinäkuu | juli | juli |  
|   | August | august | augustus | elokuu | august | augusti |  
|   | September | september | september | syyskuu | september | september |  
|   | October | oktober | oktober | lokakuu | oktober | oktober |  
|   | November | november | november | marraskuu | november | november |  
|   | December | december | december | joulukuu | desember | decembe |  


 

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 |  
| --- | --- | --- | --- | --- | --- | --- |  
| **Days** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
|   | Monday | mandag | maandag | maanantai | mandag | måndag |  
|   | Tuesday | tirsdag | dinsdag | tiistai | tirsdag | tisdag |  
|   | Wednesday | onsdag | woensdag | keskiviikko | onsdag | onsdag |  
|   | Thursday | torsdag | donderdag | torstai | torsdag | torsdag |  
|   | Friday | fredag | vrijdag | perjantai | fredag | fredag |  
|   | Saturday | lørdag | zaterdag | lauantai | lørdag | lördag |  
|   | Sunday | søndag | zondag | sunnuntai | søndag | söndag |  


 

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 |  
| --- | --- | --- | --- | --- | --- | --- |  
| **Date terms** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
|   | day/days | dag/dage | dag/dagen | päivä/päivä | dag/dager | dag/dagar |  
|   | week/weeks | uge/uger | week/weken | viikko/viikkoa | uke/uker | vecka/veckor |  
|   | year/years | år/år | jaar/jaren | vuosi/vuotta | år/år | år/år |  


 
 
 

## **Abbreviations**

Use initial case and uppercase only in English. No three&hyphen;letter abbreviations for short&hyphen;month names in Finland.

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 |  
| --- | --- | --- | --- | --- | --- | --- |  
| **Months** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
|   | Jan | jan. | jan | tammi | jan. | jan |  
|   | Feb | feb. | feb | helmi | feb. | feb |  
|   | Mar | mar. | mrt | maalis | mar. | mar |  
|   | Apr | apr. | apr | huhti | apr. | apr |  
|   | May | maj | mei | touku | mai | maj |  
|   | Jun | juni | jun | kesä | jun. | jun |  
|   | Jul | juli | jul | heinä | jul. | jul |  
|   | Aug | aug. | aug | elo | aug. | aug |  
|   | Sep | sept. | sep | syys | sep. | sep |  
|   | Oct | okt. | okt | loka | okt. | okt |  
|   | Nov | nov. | nov | marras | nov. | nov |  
|   | Dec | dec. | dec | joulu | des. | dec |  


 

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 | Column 6 | Column 7 |  
| --- | --- | --- | --- | --- | --- | --- |  
| **Days** | **🇬🇧** | **🇩🇰** | **🇳🇱** | **🇫🇮** | **🇳🇴** | **🇸🇪** |  
|   | Mon | man. | ma | ma | man. | mån |  
|   | Tue | tirs. | di | ti | tir. | tis |  
|   | Wed | ons. | wo | ke | ons. | ons |  
|   | Thu | tors. | do | to | tor. | tor |  
|   | Fri | fre. | vr | pe | fre. | fre |  
|   | Sat | lør. | za | la | lør. | lör |  
|   | Sun | søn. | zo | su | søn. | sön |  


> Some extra info:  
> The official Norwegian short forms for days are "ma.", "ti.", "on.", ... but using all three letters improves readability.

## Related content

  
[Formatting dates and times in data](https://www.gov.uk/government/publications/open-standards-for-government/date-times-and-time-stamps-standard)  
  
[Numbers  (International Language Environments Guide) ](https://docs.oracle.com/cd/E19455-01/806-0169/overview-8/index.html)  
  
[Date and Time Formats](https://www.w3.org/TR/NOTE-datetime)  
  
