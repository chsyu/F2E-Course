# frontend-design

Design specification for this React project.

Reference: https://agenticskills.io/skills/frontend-design

Technical rules, including Tailwind in React, live in `tech/stack.md`.

## When to use

- Building or restyling a page, component, or dashboard in this project

Do not start from a vague request such as "make a modern professional page" without identifying the product.

## Confirm before designing

Identify:

1. What the product is
2. Who the user is
3. The one job of this page
4. Which data must appear

If the brief omits these, propose concrete assumptions and confirm them before designing.

## Plan before code

The first response is a design plan only. Do not write components yet.

- Color: 4 to 6 named hex values, each mapped to an `@theme` token name
- Type: one sans-serif family, and the size and weight for heading, body, and meta text
- Layout: section order, which section becomes its own component, and where the primary action sits
- State: what the user can change, and which parent component owns that state
- Principles: decoration this page will remove

Review the plan against the brief. If the plan could fit any product, rewrite it.

## Visual constraints

- Primary color: natural green, with low-saturation neutrals
- Minimal layout; whitespace separates sections
- Sans-serif throughout; hierarchy comes from size and weight
- Body text no smaller than 16px
- Sections have clear margin and padding
- One primary action only

## Build the plan as React

- One visual section is one component in `src/components/`.
- Numbers, lists, and repeated copy live in `src/data/` and arrive as props.
- The primary action is one `<button type="button">`. Its handler is a callback prop.
- A form is controlled. Validation text is state rendered next to the form.
- Show a panel by rendering its component. Do not hide markup by toggling a DOM attribute from outside React.
- Put color, type, spacing, and layout in `className`, using the tokens named in the plan.
- A section is a `<section>` with padding. Do not wrap every block in the same rounded card.
- Repeat a row by mapping data. Do not copy the same JSX once per item.
- A repeated visual pattern becomes a component, not a new CSS class.

## Design principles

- Make the page's job understandable before adding decoration
- Color must express hierarchy; do not mix several accent colors
- Borders, badges, and numbering appear only when they carry information
- Copy is written from the user's side; buttons say what will happen
- Spend boldness in one place; keep the rest quiet

## Avoid

- Purple-blue gradient heroes
- Dark backgrounds with neon accents
- Identical rounded cards for every block
- Undersized type and cramped spacing
- Serif headings added only for "design feel"
- Extra buttons, badges, and status pills
- Generic product voice such as "welcome back" or "all-in-one hub"
- Raw hex values or the `style` prop where a token utility exists
- A component-library look: default shadows, cards, and pill badges

## Self-check after building

1. Are the product and primary action obvious?
2. Is there only one accent color family?
3. Is body text at least 16px?
4. Do sections have clear padding?
5. Are there unnecessary decorations, badges, or extra buttons?
6. Would removing this skill turn the page back into a generic AI dashboard?
7. Does each section have its own component, with changing data passed in as props?
8. Do colors in JSX use token utilities such as `bg-leaf`, rather than raw hex?
