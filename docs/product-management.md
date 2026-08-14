# Resight Eyecare & Eyewear — Product Management Guide

Welcome to the **Resight Eyecare & Eyewear** product management documentation. This guide explains how to manage product inventory, add new products, update prices/details, hide items, and understand the data architecture.

---

## Quick Workflow: How to Add a New Product in 6 Steps

```text
Step 1: Put product images into  -->  public/images/products/
Step 2: Open                     -->  data/products.json
Step 3: Copy                     -->  Product Template (below)
Step 4: Fill                     -->  Product details & save
Step 5: Save file                -->  data/products.json
Step 6: Refresh website          -->  Product appears automatically!
```

---

## Product JSON Template

Copy and paste this template into `data/products.json` whenever you want to add a new product:

```json
{
  "id": "resight-classic-black",
  "slug": "resight-classic-black",
  "name": "Resight Classic Black",

  "category": "eyeglasses",
  "gender": "men",

  "frameShape": "rectangle",
  "color": "Black",
  "material": "Italian Acetate",

  "price": 2499,
  "currency": "INR",

  "shortDescription": "Classic black rectangular frame.",
  "description": "A refined rectangular frame designed for everyday comfort and style.",

  "images": [
    "/images/products/resight-classic-black-1.jpg"
  ],

  "badge": "New Arrival",
  "specs": "52-18-145",
  "colors": ["Classic Black", "Tortoise"],

  "featured": true,
  "available": true
}
```

---

## Field Specifications & Allowed Values

### 1. Categories (`category`)
Must use one of the following exact lowercase values:
- `"eyeglasses"` → Displayed in UI as *Eyeglasses*
- `"sunglasses"` → Displayed in UI as *Sunglasses*
- `"contact-lenses"` → Displayed in UI as *Contact Lenses*
- `"accessories"` → Displayed in UI as *Accessories*

### 2. Genders (`gender`)
Must use one of the following exact lowercase values:
- `"men"` → Displayed in UI as *Men*
- `"women"` → Displayed in UI as *Women*
- `"kids"` → Displayed in UI as *Kids*
- `"unisex"` → Appears under both Men and Women filters

### 3. Identifiers (`id` and `slug`)
- **`id`**: Unique string identifier (e.g., `"resight-arc"`).
- **`slug`**: URL-friendly slug (lowercase, hyphen-separated, e.g. `"resight-arc"`). The product detail page will be accessible at `/shop/resight-arc`.

### 4. Pricing (`price` & `currency`)
- **`price`**: Enter a plain number without commas or currency symbols (e.g. `2499`).
- **`currency`**: `"INR"`. The website automatically formats `2499` as `₹2,499`.

### 5. Product Images (`images`)
- Place image files inside `public/images/products/` (e.g., `public/images/products/classic-black.jpg`).
- Set image paths relative to public root: `"/images/products/classic-black.jpg"` or direct external image URLs.
- The first image in the `"images"` array will be used as the primary Product Card image.

---

## Product Management Tasks

### How to Hide / Discontinue a Product
To temporarily hide a product from the Shop catalog without deleting its data:
```json
"available": false
```
When you want the product to appear again, set:
```json
"available": true
```

### How to Mark a Product as Featured
To include a product in featured showcase sections:
```json
"featured": true
```

### How to Update Product Information
To update prices, descriptions, colors, or images:
1. Open `data/products.json`.
2. Locate the product by its `"id"` or `"slug"`.
3. Modify the desired value (e.g. change `"price": 2499` to `"price": 2199`).
4. Save the file and refresh your browser. No code changes required!

---

## Future Google Sheets Integration Architecture

The application uses a **Product Repository Pattern** (`IProductRepository`).

Currently:
```text
data/products.json  ──►  JsonProductRepository  ──►  ProductService  ──►  Website UI
```

Future:
```text
Google Sheet Row   ──►  GoogleSheetsProductRepository  ──►  ProductService  ──►  Website UI
```

### Google Sheet Column Mapping Table
When connecting Google Sheets in the future, your spreadsheet header row will map directly to the product fields:

| Column Header | Data Type | Example Value | Description |
|---|---|---|---|
| `id` | String | `resight-classic-black` | Unique product identifier |
| `slug` | String | `resight-classic-black` | URL slug for product page |
| `name` | String | `Resight Classic Black` | Product name displayed on site |
| `category` | Enum | `eyeglasses` | `eyeglasses`, `sunglasses`, `contact-lenses`, `accessories` |
| `gender` | Enum | `men` | `men`, `women`, `kids`, `unisex` |
| `frameShape` | String | `rectangle` | Frame geometry shape |
| `color` | String | `Black` | Primary color name |
| `material` | String | `Italian Acetate` | Frame material |
| `price` | Number | `2499` | Numerical price in INR |
| `currency` | String | `INR` | Currency code |
| `shortDescription` | String | `Classic black frame.` | Short summary |
| `description` | String | `Refined rectangular frame...` | Full detail description |
| `image1` | URL/Path | `/images/products/1.jpg` | Primary product photo |
| `image2` | URL/Path | `/images/products/2.jpg` | Secondary photo |
| `badge` | String | `New Arrival` | Display badge tag (optional) |
| `featured` | Boolean | `TRUE` | `TRUE` or `FALSE` |
| `available` | Boolean | `TRUE` | `TRUE` or `FALSE` |

---

## Summary Checklist
- [x] No frontend code modification required to add or edit products.
- [x] Header & Footer remain untouched across all pages.
- [x] Product Data Service isolates data source from UI components.
- [x] Google Sheets migration ready.
