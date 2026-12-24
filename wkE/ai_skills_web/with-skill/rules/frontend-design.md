# frontend-design

Design specification for the agent. This file applies to this project.

Reference: https://agenticskills.io/skills/frontend-design

## When to use

- Building or restyling a web page, component, dashboard, or comparison sample
- Designing or restyling pages in this folder

Do not start from a vague request such as "make a modern professional page" without identifying the product.

## Confirm before designing

Identify:

1. What the product is
2. Who the user is
3. The one job of this page
4. Which data must appear

If the brief omits these, propose concrete assumptions and confirm them before designing.

## Plan before code

The first response is a design plan only. Do not write HTML yet.

- Color: 4 to 6 named hex values
- Type: typefaces and the roles of headings and body
- Layout: section order, alignment, primary action placement
- Principles: decoration this page will remove

Review the plan against the brief. If the plan could fit any product, rewrite it.

## Visual constraints

- Primary color: natural green, with low-saturation neutrals
- Minimal layout; whitespace separates sections
- Sans-serif throughout; hierarchy comes from size and weight
- Body text no smaller than 16px
- Sections have clear margin and padding
- One primary action only
- Implementation: follow `tech/stack.md`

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

## Self-check after building

1. Are the product and primary action obvious?
2. Is there only one accent color family?
3. Is body text at least 16px?
4. Do sections have clear padding?
5. Are there unnecessary decorations, badges, or extra buttons?
6. Would removing this skill turn the page back into a generic AI dashboard?
