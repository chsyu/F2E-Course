# Frontend technical specification

This file is the technical specification for this project. It is not a visual design skill.

Design rules live in `rules/frontend-design.md`.

## Stack

- UI: React 19, function components, JSX
- Build: Vite
- Style: Tailwind CSS v4, loaded by `@tailwindcss/vite`
- Language: JavaScript (`.js` / `.jsx`). Do not add TypeScript unless asked
- Do not add React Router, a global store, a component library, or a class-name package unless asked

Describe the page as components and state. Do not read or update the DOM to render UI.

## React

- One component per file. Default-export it. Name the file the same as the component.
- Pass data in through props. Pass events out through callback props, such as `onToggleRecord` and `onMarkDone`.
- Keep shared state in the nearest parent that both reads and writes it.
- Use `useState` for values that change. Compute every other value while rendering.
- Do not copy props into state.
- Do not mutate state. Replace arrays with `map` and `filter`.
- Render a list with a stable `id` as `key`. Do not use the array index when items can be added or removed.
- Use controlled inputs: `value` and `onChange`.
- Bind events with React props: `onClick`, `onSubmit`, `onChange`.
- Call hooks only at the top level of a function component.
- Show and hide UI by rendering it: `{isOpen ? <RecordPanel /> : null}`.
- Use `useRef` only when a component must touch a real node, such as focusing a field. Do not use a ref to read a form value or remove a node.
- Mount the app once in `src/main.jsx`. Components do not look up elements.

```jsx
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

function handleMarkDone(todoId) {
  setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== todoId));
}
```

## Tailwind CSS in React

Style components with the `className` prop. Do not add CSS Modules, styled-components, or a stylesheet for each component.

- Put design tokens in `src/index.css` inside `@theme`. Use the utilities those tokens create: `bg-leaf`, `text-mist`, `border-line`.
- Do not repeat a token as an arbitrary value: `bg-leaf`, not `bg-[#2f6a4a]`.
- Write every class as a complete string. Tailwind cannot see a name built at runtime: `bg-leaf`, not `` bg-${color} ``.
- Keep conditional classes in the component. Join complete strings. Do not install a class-name package unless asked.

```jsx
const buttonClass = isOpen ? "bg-leaf text-white" : "bg-paper text-moss";
```

- Order utilities so a class is easy to scan: layout, spacing, typography, color, interaction.
- Write the narrow layout first. Add wider screens with prefixes such as `min-[28rem]:` and `md:`.
- Use variant prefixes for interaction: `hover:`, `focus-visible:`, `disabled:`.
- Body text uses `text-base` or a larger size.
- Keep document-level CSS in `src/index.css`: the font, the focus ring, and reduced motion. Do not use `@apply` to hide utilities inside CSS.
- Do not use the `style` prop for layout, color, or type that a utility can express.
- When the same long `className` appears in several places, extract a component. Do not invent a second class system.

## JavaScript style

Source: https://google.github.io/styleguide/jsguide.html

Use only the parts below. Do not import Closure, `goog.module`, or the rest of that guide unless asked.

- Save source files as UTF-8
- Use `const` by default; use `let` only when the binding must change; never use `var`
- Use camelCase for variables, functions, and props
- Use PascalCase for components
- End statements with semicolons
- Use braces for all control structures
- Write one statement per line
- Prefer clear names over short names

## File placement

- App entry: `src/main.jsx` and `src/App.jsx`
- Components: `src/components/`
- Page data: `src/data/`
- Tailwind entry and tokens: `src/index.css`
- Static files: `public/`
