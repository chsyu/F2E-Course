# Frontend technical specification

This file is the technical specification for this project. It is not a visual design skill.

Design rules live in `rules/frontend-design.md`.

## Stack

- Markup: HTML
- Style: Tailwind CSS v4
- Behavior: vanilla JavaScript
- Do not use jQuery, or other DOM libraries that wrap the browser API
- Select elements with `document.querySelector` and `document.querySelectorAll`
- Do not use `document.getElementById`, `document.getElementsByClassName`, `document.getElementsByName`, or `document.getElementsByTagName`
- Use `querySelector` in place of `getElementById` and those older selectors
- Bind events with `addEventListener`
- Keep CSS tokens in the page or in `css/base.css`; do not invent a second styling system

## Selected rules from the Google JavaScript Style Guide

Source: https://google.github.io/styleguide/jsguide.html

Use only the parts below. Do not import Closure, `goog.module`, or the rest of that guide unless asked.

- Save source files as UTF-8
- Use `const` by default; use `let` only when the binding must change; never use `var`
- Use camelCase for variables and functions
- End statements with semicolons
- Use braces for all control structures
- Write one statement per line
- Prefer clear names over short names
- Check for missing DOM nodes before using them

## File placement

- Page scripts stay in `js/`
- Shared page CSS stays in `css/`
