# @inbo/ng-inbo

Angular components, directives and services for INBO (Research Institute for
Nature and Forest) applications. Built on Angular Material, styled with the
Flanders Art fonts and the type scale of the
[Vlaanderen Design System](https://www.vlaanderen.be/vlaanderen-design-system).

## Requirements

- Angular 22.x and Angular Material 22.x
- Node.js 22.x

## Installation

The package is published to GitHub Packages, which needs a token even for
public packages. See
[Installing and releasing](https://github.com/inbo/inbo-component-library/blob/main/docs/installing-and-releasing.md#installing-the-library)
for the `.npmrc` setup.

```bash
ng add @inbo/ng-inbo --projectName <project-name>
```

`ng add` installs the package and copies its assets (fonts and images) to
`/assets/` in your build. If you install with `npm install` instead, add the
assets to your project in `angular.json` yourself:

```json
"assets": [
  {
    "glob": "**/*",
    "input": "./node_modules/@inbo/ng-inbo/assets/",
    "output": "./assets/"
  }
]
```

The theme loads the fonts from `/assets/fonts/`. If they are missing, text
falls back to the browser's sans-serif and serif fonts.

## Setup

### 1. Register the providers

```typescript
import { provideNgInboCore } from '@inbo/ng-inbo';

export const appConfig: ApplicationConfig = {
  providers: [provideNgInboCore({ apiUrl: environment.apiUrl })],
};
```

### 2. Include the theme

In your global `styles.scss`:

```scss
@use '@inbo/ng-inbo/styles/inbo-theme/inbo-theme';
```

The theme sets up the Angular Material theme, the fonts, the type scale and the
data table's global styles. Include it once. Apps that build their own Material
theme should follow [Using your own Material theme](#using-your-own-material-theme)
instead.

### 3. Add `mat-typography` to the body

```html
<body class="mat-typography"></body>
```

Without this class, plain `h1`–`h6` and `p` elements are not styled. The
Material classes such as `.mat-headline-5` work anywhere.

Don't set another `font-family` on `body`; it overrides the Flanders fonts for
all text. Use `$flanders-font` if you need to set it explicitly.

## Typography

Headings `h1`–`h3` use Flanders Art Serif. Everything else uses Flanders Art
Sans. Headings become smaller below 768px wide.

| Use for                 | Element or class                | Size (below 768px) | Weight |
| ----------------------- | ------------------------------- | ------------------ | ------ |
| Page title              | `h1`, `.mat-headline-5`         | 40px (32px)        | 500    |
| Section title           | `h2`, `.mat-headline-6`         | 32px (26px)        | 500    |
| Subsection title        | `h3`, `.mat-subtitle-1`         | 26px (22px)        | 500    |
| Minor headings          | `h4`–`h6`, `.mat-h4`–`.mat-h6`  | 22, 20, 18px       | 500    |
| Body text, table cells  | `p`, `.mat-body`, `.mat-body-2` | 16px               | 400    |
| Emphasised body text    | `.mat-body-strong`              | 16px               | 500    |
| Hints, captions, labels | `.mat-caption`, `.mat-small`    | 14px               | 400    |

Line heights are 1.2 for headings and 1.5 for body text. Material components
(form fields, menus, tables, buttons, dialogs) pick up the scale automatically,
so you don't need classes on them.

Choose headings by document structure, not by size: one `h1` per page, then
`h2`, `h3` and so on. If you need a different look for the same level, use a
class, for example `<h2 class="mat-h4">`.

The Storybook story **Fundamentals/Typography** shows every level rendered with
the live theme.

### Fonts and font weights

| Weight  | CSS value       | Sans | Sans italic | Serif |
| ------- | --------------- | ---- | ----------- | ----- |
| Light   | `300`           | ✓    | ✓           | ✓     |
| Regular | `400`, `normal` | ✓    | ✓           | ✓     |
| Medium  | `500`           | ✓    | ✓           | ✓     |
| Bold    | `700`, `bold`   | ✓    | ✓           | ✓     |

Use only these weights. Values in between, such as `600`, render with the
nearest available file, usually Bold.

The fonts may only be used for projects of and for the Flemish government.

### SCSS variables

```scss
@use '@inbo/ng-inbo/styles/inbo-theme/partials/variables' as inbo;

.title {
  font-family: inbo.$flanders-serif-font; // 'Flanders Serif'
}

.label {
  font-family: inbo.$flanders-font; // Flanders (sans)
  color: inbo.$inbo-text-color;
}
```

## Using your own Material theme

Apps that define their own Material theme (for example to combine it with
Tailwind) don't include `inbo-theme.scss`. Use the partials instead, so
ng-inbo components still get the right fonts, type scale and table styles:

```scss
@use '@angular/material' as mat;
@use '@inbo/ng-inbo/styles/inbo-theme/partials/palette' as inbo;
@use '@inbo/ng-inbo/styles/inbo-theme/partials/typography' as inbo-typography;
@use '@inbo/ng-inbo/styles/inbo-theme/partials/data-table' as inbo-table;

$theme: mat.m2-define-light-theme(
  (
    color: (
      primary: mat.m2-define-palette(inbo.$inbo-primary),
      accent: mat.m2-define-palette(inbo.$inbo-primary),
    ),
    typography: inbo-typography.$flanders-typography,
  )
);

@include mat.all-component-themes($theme);
@include inbo-typography.flanders-typography-overrides();
@include inbo-table.data-table-theme();
```

- `$flanders-typography` is the Material typography config. Using the
  `typography` partial also registers the fonts.
- `flanders-typography-overrides()` adds what Material's config can't express:
  the `h4`–`h6` sizes, the smaller headings below 768px and the dialog title
  size. Include it after `mat.all-component-themes`.
- `data-table-theme()` adds global styles `inbo-data-table` needs.

If you keep your own typography config, still register the fonts with
`@use '@inbo/ng-inbo/styles/inbo-theme/partials/flanders-fonts';`.

## Upgrading to the Vlaanderen Design System typography

This release replaces the Webuniversum v3 type scale. Check the following when
you upgrade:

- **Font files:** the `.ttf` files are replaced by `.woff2` files, and Flanders
  Art Serif and Sans italic are added. If your app references
  `/assets/fonts/FlandersArtSans-*.ttf` directly, remove those `@font-face`
  rules; the theme registers the fonts.
- **Font weights:** the files used to be registered one step too heavy. If you
  used `font-weight: 700` or `bold` to get the Medium look, use `500`. If you
  used `500` to get Regular, use `400`.
- **Headings:** `h1`–`h3` now use Flanders Art Serif, and all headings change
  size slightly. Check page titles and pages with many headings.
- **Body text and tables:** still 16px, with a line height of 24px instead of
  about 19px. Table cells use weight 400 instead of 300; table headers are 16px
  instead of 20px. Single-line table rows keep their height.
- **Own Material theme:** include `flanders-typography-overrides()` as shown
  above.

## Components

- **Data Table** - Sorting, filtering, pagination and row actions
- **Autocomplete** and **Chip Autocomplete** - Autocomplete inputs
- **Header** - Header with Flanders branding
- **Menu Bar** - Navigation menu
- **Key-Value** - Labelled values
- **Loading Spinner** - Loading indicator
- **Button Group** - Grouped buttons
- **Simple Message Dialog** - Message dialog
- **Vlaanderen Logo** - The Flanders logo
- **Filterable Data List Page** - Base class for pages with a filtered list

## Directives

- **Auto Focus** - Focuses an element when it appears
- **Click Outside** - Emits when a click happens outside the element
- **Debounced Input** - Debounced input changes
- **Form Change** - Form change tracking
- **Input Mask** - Input formatting and masking
- **Positive Numbers** - Restricts input to positive numbers

## Services

- **HTTP Service** - Base class for API services
- **Coordinate Services** - Belgian Lambert projection utilities

## Release notes

- [Releases](https://github.com/inbo/inbo-component-library/releases)
- [CHANGELOG.md](https://github.com/inbo/inbo-component-library/blob/main/projects/ng-inbo/CHANGELOG.md)

## License

MIT
