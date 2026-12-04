# @inbo/ng-inbo

Angular components, directives and services for INBO (Research Institute for
Nature and Forest) applications. Built on Angular Material, styled with the
Flanders Art fonts, type scale and component shapes of the
[Vlaanderen Design System](https://www.vlaanderen.be/vlaanderen-design-system),
in the INBO colours.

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
| Buttons                 | Material buttons                | 16px               | 400    |

Line heights are 1.2 for headings and 1.5 for body text. Button labels are
Regular instead of the design system's Medium, which looked too heavy in INBO
apps. Material components
(form fields, menus, tables, buttons, dialogs) pick up the scale automatically,
so you don't need classes on them.

Choose headings by document structure, not by size: one `h1` per page, then
`h2`, `h3` and so on. If you need a different look for the same level, use a
class, for example `<h2 class="mat-h4">`.

Leave `font-family`, `font-size` and `font-weight` on headings and text to the
theme, and style only layout and colour in your components. Overriding them
makes your app drift from the design system and from other INBO apps. For a
one-off size the scale doesn't cover, such as a large banner title, set only
`font-size`.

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
@use '@inbo/ng-inbo/styles/inbo-theme/partials/buttons' as inbo-buttons;
@use '@inbo/ng-inbo/styles/inbo-theme/partials/data-table' as inbo-table;

$theme: mat.m2-define-light-theme(
  (
    color: (
      primary: mat.m2-define-palette(inbo.$inbo-primary),
      accent: mat.m2-define-palette(inbo.$inbo-primary),
      warn: mat.m2-define-palette(inbo.$inbo-warn),
    ),
    typography: inbo-typography.$flanders-typography,
  )
);

@include mat.all-component-themes($theme);
@include inbo-typography.flanders-typography-overrides();
@include inbo-buttons.inbo-button-overrides();
@include inbo-table.data-table-theme();
```

- `$flanders-typography` is the Material typography config. Using the
  `typography` partial also registers the fonts.
- `flanders-typography-overrides()` adds what Material's config can't express:
  the `h4`–`h6` sizes, the smaller headings below 768px and the dialog title
  size. Include it after `mat.all-component-themes`.
- `inbo-button-overrides()` gives Material buttons the Vlaanderen Design System
  shape. Include it after `mat.all-component-themes`.
- `data-table-theme()` adds global styles `inbo-data-table` needs.

If you keep your own typography config, still register the fonts with
`@use '@inbo/ng-inbo/styles/inbo-theme/partials/flanders-fonts';`.

## Header and menu bar

Every INBO app uses the same header and menu bar. Put them at the top of
`app.component.html`:

```html
<inbo-header
  [titles]="['Vlaanderen', 'Instituut Natuur- en Bosonderzoek', 'Flora']" />
<inbo-menu-bar
  [menuItems]="menuItems"
  [loggedInUserName]="userName"
  [userMenuItems]="[{ name: 'Profiel', url: ['profiel'] }]"
  (loginButtonClick)="login()"
  (logoutButtonClick)="logout()">
  <!-- Optional: app-specific controls, such as a search field -->
  <input inboMenuBarActions type="search" aria-label="Zoek project" />
</inbo-menu-bar>
```

```ts
import { InboMenuItem } from '@inbo/ng-inbo';

menuItems: Array<InboMenuItem> = [
  { name: 'Home', url: [''] },
  { name: 'Taxa', url: ['taxa'] },
  {
    name: 'Verspreiding',
    submenuItems: [
      { name: 'Taxa per hok', url: ['verspreiding', 'taxa-per-hok'] },
      { name: 'Verspreidingskaart', url: ['verspreiding'] },
    ],
  },
  { name: 'Handleiding', url: 'https://example.org', externalLink: true },
];
```

- **Active page:** the link that best matches the current URL gets a white bar
  underneath and `aria-current="page"`. The longest matching path wins, and
  `['']` only matches the home page. A group is active when one of its links
  is.
- **Signed in or out:** without `loggedInUserName` the bar shows an
  "Aanmelden" button; with it, a user menu with `userMenuItems` and
  "Afmelden".
- **Header on small screens:** below 768px `inbo-header` shows only the logo
  and the last of `titles`, and "Contacteer ons" becomes an icon button. Put
  your app name last.
- **Small screens:** below 1024px the links and the user menu move into a panel
  behind a menu button. Content in `inboMenuBarActions` stays in the bar, so
  keep it compact or hide parts of it on small screens.
- **Roles:** filter `menuItems` in your app before passing them in.
- **Width:** the content is 1000px wide by default. Match your page width with
  `inbo-menu-bar { --inbo-menu-bar-max-width: 1280px; }`.

Don't build your own menu bar; if something is missing, add it to this
library so every app gets it.

## Buttons

Use Material's buttons. The theme makes them 40px high with 8px corners and no
shadow. Pick the button by how important the action is:

| Action                                | Button                                 |
| ------------------------------------- | -------------------------------------- |
| Main action, one per view ("Opslaan") | `mat-flat-button color="primary"`      |
| Other actions next to it              | `mat-stroked-button`                   |
| Low-emphasis actions ("Annuleren")    | `mat-button`                           |
| Icon only, with an `aria-label`       | `mat-icon-button`                      |
| Destructive actions ("Verwijderen")   | add `color="warn"` to any of the above |

Outlined buttons are INBO pink even without `color`. Don't use
`mat-raised-button` in new code: without its shadow it looks like a flat
button. Don't style buttons yourself; the theme handles height, corners,
padding, colour and font. The **Fundamentals/Buttons** story shows every
variant.

## Pages and feedback

Wrap each page in `inbo-page`. It sets the width, the h1, an optional subtitle
and breadcrumb, and actions next to the title:

```html
<inbo-page
  pageTitle="Bezoeken"
  pageSubtitle="Alle bezoeken die je hebt ingevoerd">
  <inbo-breadcrumb
    inboPageBreadcrumb
    [items]="[{ name: 'Mijn Flora', url: ['waarnemingen'] }, { name: 'Bezoeken' }]" />
  <div inboPageActions>
    <button mat-flat-button color="primary">Nieuw bezoek</button>
  </div>
  <!-- page content -->
</inbo-page>
```

- `appearance="card"` puts the page on a white surface with a shadow, as in
  Flora. The default is `plain`.
- Set `--inbo-page-max-width` to match `--inbo-menu-bar-max-width` if you
  change the width.
- In `inbo-breadcrumb`, the last item is the current page and is not a link.

Show feedback with the component that fits how long the user needs it:

- **`inbo-message`** for information that stays on the page, such as "Er zijn
  geen resultaten" or a summary of form errors. Set `status` (`info`,
  `success`, `warning`, `error`), an optional `heading`, and `closable` if the
  user may hide it. Put buttons in an element with `inboMessageActions`.
- **`InboNotificationService`** for short confirmations after an action, such
  as "Bezoek opgeslagen". It shows a toast in the bottom right:
  `notifications.success('Bezoek opgeslagen.')`. There are also `info`,
  `warning` and `error`, with an optional `{ heading, duration }`. Info and
  success close after 5 seconds, warnings and errors after 10. Use it instead
  of `MatSnackBar.open`.
- **`InboDialogService.confirm()`** before an action the user can't easily
  undo. It emits `true` when the user continues:

  ```ts
  this.dialogs
    .confirm({
      title: 'Bezoek verwijderen?',
      message: 'Je kan dit niet ongedaan maken.',
      continueButtonText: 'Verwijderen',
      destructive: true,
    })
    .pipe(filter(Boolean))
    .subscribe(() => this.delete());
  ```

- **`inbo-tag`** for a short status label, such as "Gevalideerd", with the same
  `status` colours.

The status colours follow the INBO palette: `info` is neutral grey with a pink
icon and `error` uses the warn red. INBO has no green or yellow, so `success`
and `warning` use the Vlaanderen Design System colours. The **Fundamentals/Colors**
story shows them.

## Upgrading from 5.x

This release replaces the Webuniversum v3 type scale, reworks the menu bar and
buttons, and adds page and feedback components.
Check the following when you upgrade:

- **Font files:** the `.ttf` files are replaced by `.woff2` files, and Flanders
  Art Serif and Sans italic are added. If your app references
  `/assets/fonts/FlandersArtSans-*.ttf` directly, remove those `@font-face`
  rules; the theme registers the fonts.
- **Font weights:** the files used to be registered one step too heavy. If you
  used `font-weight: 700` or `bold` to get the Medium look, use `500`. If you
  used `500` to get Regular, use `400`.
- **Headings:** `h1`–`h3` now use Flanders Art Serif, and all headings change
  size slightly. Check page titles and pages with many headings. If your app
  sets its own font, size or weight on headings, consider removing those rules
  so the theme's scale applies.
- **Body text and tables:** still 16px, with a line height of 24px instead of
  about 19px. Table cells use weight 400 instead of 300; table headers are 16px
  instead of 20px. Single-line table rows keep their height.
- **Own Material theme:** include `flanders-typography-overrides()` and
  `inbo-button-overrides()`, and add the INBO `warn` palette, as shown in
  [Using your own Material theme](#using-your-own-material-theme).
- **Menu bar:** if your app has its own menu bar, replace it with
  `inbo-menu-bar`. Links are now `<a>` elements, so ctrl-click and "open in
  new tab" work. For external links, `url` is a string with the full URL.
  `InboMenuItem` is now a union of `InboMenuLink` and `InboMenuGroup`; check
  for a group with `'submenuItems' in item`.
- **Buttons:** all buttons are 40px high with 8px corners, and raised buttons
  lose their shadow. Remove your own button height, radius and shadow rules,
  and replace `mat-raised-button` with the buttons in [Buttons](#buttons).
  Outlined buttons now have a border in their own colour, and are pink
  without `color`. Labels stay Regular (400).
- **Simple message dialog:** `hideCancelButtonText` now hides the cancel
  button, and the continue button is a filled primary button. Prefer
  `InboDialogService.confirm()` over opening the dialog yourself.
- **Pages and feedback:** consider replacing your own page component, snack
  bar calls, confirm dialogs and status labels with the components in
  [Pages and feedback](#pages-and-feedback).

## Components

- **Data Table** - Sorting, filtering, pagination and row actions
- **Autocomplete** and **Chip Autocomplete** - Autocomplete inputs
- **Header** - Header with Flanders branding
- **Menu Bar** - Navigation bar with active page and mobile menu, see
  [Header and menu bar](#header-and-menu-bar)
- **Page** and **Breadcrumb** - Page frame with title and actions, see
  [Pages and feedback](#pages-and-feedback)
- **Message** and **Tag** - Status messages and labels
- **Key-Value** - Labelled values
- **Loading Spinner** - Loading indicator
- **Button Group** - Grouped buttons
- **Simple Message Dialog** - Message dialog, opened by `InboDialogService`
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
- **Notification Service** - Toasts for short feedback
- **Dialog Service** - Confirm dialogs

## Release notes

- [Releases](https://github.com/inbo/inbo-component-library/releases)
- [CHANGELOG.md](https://github.com/inbo/inbo-component-library/blob/main/projects/ng-inbo/CHANGELOG.md)

## License

MIT
