# `@revival365/ui`

Shared UI primitives for Revival365 properties.

## What belongs here

Only reusable base primitives:

- `Button`
- `ButtonLink`
- `Card`
- `Badge`
- `FormField`
- `TextInput`
- `TextArea`
- shared tokens and button styles in `styles.css`

## What stays outside

Keep app-specific compositions in the product app:

- `PlanCard`
- `PageHero`
- `SiteHeader`
- `SiteFooter`
- dashboard compositions
- quiz logic

## Local usage in this repo

The marketing site imports the shared stylesheet in `app/globals.css`:

```css
@import "../packages/revival365-ui/styles.css";
```

And app-facing wrappers re-export the primitives from `components/ui/*`.

## Reuse in another app

For `/opt/healthysnc`, copy or extract this folder as a package and import:

```jsx
import { Button, Card, FormField, TextInput } from "@revival365/ui";
import "@revival365/ui/styles.css";
```

If the other app is in the same monorepo, prefer a workspace package. If it is separate, publish or vendor this folder and keep `styles.css` with it.
