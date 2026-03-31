
# Guidelines

---

## **Font family**

YDS supports two typefaces: (1) `Open Sans` for content and headings and (2) `Inter` for numerical values including passwords, email addresses, IBAN and license numbers.

### **Open Sans**

Open Sans is our secondary font and it comes in three weights. Open Sans is designed and optimised for legibility across web, and mobile interfaces, and has excellent legibility characteristics in its letterforms, especially in smaller sizes and in larger quantities. We use this type for body text.

![Img](https://studio-assets.supernova.io/design-systems/489281/4e439b4a-5efc-4852-9fdc-bec33d158464.svg)

### **Inter**

Inter is our tertiary font and it comes in three weights. Inter is designed to improve legibility on computer screens. It's useful when you want to distinguish similar characters, such as `0` and `O`.

> Some extra info:  
> **Supported**
1. double&hyphen;storey&hyphen;a for characters
2. monospace uppercase/lining for numarical values

![Img](https://studio-assets.supernova.io/design-systems/489281/4cc07449-8694-43ea-b846-3ed4f6002665.svg)

## **Use different fonts**

If you prefer different fonts than what VUD offers, you can specify the font families in these respective tokens:

  
| Column 1 | Column 2 | Column 3 |  
| --- | --- | --- |  
| **Ubuntu** | **Open Sans** | **Inter** |  
| `font&hyphen;family&hyphen;primary` | `font&hyphen;family&hyphen;secondary` | `font&hyphen;family&hyphen;tertiary` |  


> Some extra info:  
> Make sure to check if the "font&hyphen;weight" feature works with your chosen typography and enter the exact name as it is displayed in your design tool.

## **Use fixed font size**

If you prefer a static font size where every step has a fixed font size at every viewport width, use **font&hyphen;size&hyphen;fixed** tokens. This ensures that the font remains unchanged regardless of the device or screen size.
 
 
 
 

## **Use fluid font size**

If you prefer different font sizes for various screen sizes, use `font&hyphen;size&hyphen;fluid` tokens. The font size will automatically scale according to your device. These tokens allow the font to adapt and remain readable across different devices and screen resolutions.

  
| Column 1 | Column 2 | Column 3 | Column 4 | Column 5 |  
| --- | --- | --- | --- | --- |  
| Desktop |  |  |  |  |  
| **Style Name** | **Font Family** | **Size** | **Line Height** | **Weight** |  
| `heading&hyphen;xl` | Open Sans | 29 | (Auto) 39 | Regular |  
| `heading&hyphen;lg` | Open Sans | 23 | (Auto) 23 | Regular |  
| `heading&hyphen;md` | Open Sans | 15 | (Auto) 18.4 | Regular |  
| `heading&hyphen;sm` | Open Sans | 14 | (Auto) 16.1 | Regular |  
| `body&hyphen;sm` | Open Sans | 14 | (Auto) 15.1 | Regular |  
| `body&hyphen;sm&hyphen;link` | Open Sans | 14 | (Auto) 15.1 | Regular |  
| `body&hyphen;xs` | Open Sans | 13 | (Auto) 17.7 | Regular |  
| `heading&hyphen;xl` | Open Sans | 29 | (Auto) 23 | Medium |  
| `heading&hyphen;md` | Open Sans | 15 | (Auto) 18.4 | Medium |  
| `heading&hyphen;sm` | Open Sans | 14 | (Auto) 16.1 | Medium |  
| `body&hyphen;sm` | Open Sans | 14 | (Auto) 15.1 | Medium |  
| `body&hyphen;sm` | Open Sans | 14 | (Auto) 15.1 | Bold |  
| `body&hyphen;sm` | Open Sans | 13 | (Auto) 15.1 | Bold |  
