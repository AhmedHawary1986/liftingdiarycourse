# UI Coding Standards

## Component Library

**Only shadcn/ui components may be used for UI in this project.**

- Do NOT create custom components. If a UI element is needed, find the appropriate shadcn/ui component.
- Do NOT use raw HTML elements for UI (e.g. `<button>`, `<input>`, `<dialog>`) — use the shadcn/ui equivalents (`Button`, `Input`, `Dialog`, etc.).
- All shadcn/ui components live in `components/ui/`. Do not modify them.
- Install new shadcn/ui components via `npx shadcn@latest add <component>`.

## Date Formatting

Use `date-fns` for all date formatting. Do not use `Date.toLocaleDateString()`, `Intl.DateTimeFormat`, or any other date formatting approach.

### Required Format

Dates must be formatted as ordinal day + abbreviated month + full year:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2026
4th Jun 2024
```

### Implementation

```ts
import { format } from "date-fns";

function formatDate(date: Date): string {
  const day = date.getDate();
  const suffix =
    day % 10 === 1 && day !== 11 ? "st"
    : day % 10 === 2 && day !== 12 ? "nd"
    : day % 10 === 3 && day !== 13 ? "rd"
    : "th";

  return `${day}${suffix} ${format(date, "MMM yyyy")}`;
}
```
