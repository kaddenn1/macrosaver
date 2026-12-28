# MacroSaver design system

One idea drives the look: **the nutrition label**. We pick products by the label, so the site looks like one. Black on white, thick rules, heavy numbers, square corners, set against deep green with one loud lime.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `bg-ground` | `#10190d` | Page background |
| `bg-panel` | `#18230f` | Cards and inputs |
| `#a3e635` | lime | Buttons, small category names, one big block per page at most |
| White with black text | | Label facts and product photos only |
| `gray-100` to `gray-900` | green-tinted | Text and lines |

The other category colors in `lib/theme.ts` still mark their own category pages. No gradients, glows, or frosted glass.

## Type

Archivo, free under the SIL Open Font License, loaded in `app/layout.tsx` and served from our own domain.

- `h1` and `h2` use the wider cut (`font-stretch: 112%`, set in `app/globals.css`) at weight 900.
- Body text is 16px or close to it. Avoid anything under 13px in new work.
- Sentence case. No small, spaced-out capitals above headings.

## Shapes

- Square corners (2 to 4px), set once in `app/globals.css`.
- Sections open with an 8px rule, like the bar on a label.

## The label panel

`components/LabelPanel.tsx` is the signature graphic. Use it for real label facts and nothing else. Every number comes from `data/products.ts`.

## Words

1. Never mention prices, in any form.
2. Headings explain themselves: "30g+ Protein", not "High Protein".
3. One question or action per section.
4. Use the specific number: "a protein smoothie you can make in 5 minutes".
5. Say who should skip a product as well as who it suits.
6. Never claim testing we have not done. We compare labels.
