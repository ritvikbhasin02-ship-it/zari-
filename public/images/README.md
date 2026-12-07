# Zari image drop-in folder

Every image is optional. Until a file exists here, the site shows an on-brand
green-to-greige gradient placeholder labelled with the image's alt text.
Add a file with the exact name below and rebuild (`npm run build`); the
placeholder is replaced automatically.

Format: JPG, sRGB, about 85% quality. Keep the long edge at 2000px for
hero/banners and 1600px for everything else.

## Home, story and craft

| File | Ratio | Used for |
| --- | --- | --- |
| `hero.jpg` | 16:9 (art-direct for left-aligned text) | Home hero, early-access page |
| `craft.jpg` | 4:5 and 16:9 crop-safe | Home craft split, Craft page header |
| `story.jpg` | 4:5 | Our Story page |

## Collections (banner and cards)

| File | Ratio |
| --- | --- |
| `collection-everyday.jpg` | 4:5 (crops to 16:9 banner) |
| `collection-heritage.jpg` | 4:5 |
| `collection-occasion.jpg` | 4:5 |
| `collection-winter.jpg` | 4:5 |

## Journal

| File | Ratio |
| --- | --- |
| `journal-1.jpg` | 16:9 |
| `journal-2.jpg` | 16:9 |

## Lookbook (varied ratios)

| File | Ratio |
| --- | --- |
| `lookbook-1.jpg` | 3:4 |
| `lookbook-2.jpg` | 4:5 |
| `lookbook-3.jpg` | 1:1 |
| `lookbook-4.jpg` | 2:3 |
| `lookbook-5.jpg` | 4:5 |
| `lookbook-6.jpg` | 3:4 |

## Products (3:4)

Main image, one per product:

- `product-khadi-cotton-overshirt.jpg`
- `product-tussar-silk-shift-dress.jpg`
- `product-linen-wide-leg-trouser.jpg`
- `product-merino-wrap-coat.jpg`
- `product-handloom-cotton-shirt.jpg`
- `product-silk-cotton-kurta-shirt.jpg`
- `product-ikat-weave-scarf.jpg`
- `product-pashmina-stole.jpg`
- `product-block-print-cotton-dress.jpg`
- `product-chanderi-dupatta.jpg`
- `product-quilted-cotton-jacket.jpg`
- `product-bandhani-silk-scarf.jpg`

Optional gallery images (thumbnail strip on the product page): add
`product-<slug>-2.jpg` (detail of the cloth) and `product-<slug>-3.jpg`
(styled view) for any of the slugs above, for example
`product-khadi-cotton-overshirt-2.jpg`. Missing ones show a placeholder.
