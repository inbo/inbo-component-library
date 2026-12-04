# Library Development

## Overview

Development of this Angular library is done through the included demo application, which provides a live testing environment for all components.

## Primary Development Workflow (Recommended)

### Using the Demo Application

The demo app is the main development environment and includes examples of all library components:

```bash
# Start the demo application
npm run serve:demo
```

The demo app runs on http://localhost:4201 and automatically rebuilds when you make changes to the library code.

### Development Process

1. **Make changes** to library components in `projects/ng-inbo/src/`
2. **Test in demo app** - Changes are automatically reflected
3. **Add examples** to demo app for new components
4. **Build library** when ready: `npm run build:lib`

## Alternative: External Host Application

If you need to test in an external application, you can use these approaches:

### Option 1: Using npm link

```bash
# Build and link the library
npm run build:lib
cd dist/ng-inbo
npm link

# In your external host application
npm link @inbo/ng-inbo
```

### Option 2: Using install-local-dependencies

For complex dependency scenarios, you can use [install-local-dependencies](https://www.npmjs.com/package/install-local-dependencies):

Install it globally:

```bash
npm i -g install-local-dependencies
```

**Note:** When using a Node.js version manager, install it in the same Node.js version as your host application.

## Usage for External Applications

### Method 1: npm link workflow

1. **Build the library:**

   ```bash
   npm run build:lib
   ```

2. **Link the library:**

   ```bash
   cd dist/ng-inbo
   npm link
   ```

3. **Use in external application:**
   ```bash
   # In your external application workspace
   npm link @inbo/ng-inbo
   ng serve
   ```

### Method 2: install-local-dependencies workflow

1. **Build the library:**

   ```bash
   npm run build:lib
   ```

2. **Install into external application:**
   ```bash
   # In external application workspace
   npm install <relative-path>/dist/ng-inbo
   install-local-dependencies
   ng serve
   ```

## Testing

### Demo Application (Primary Testing Method)

The demo application is your main testing environment:

```bash
npm run serve:demo
```

- **URL:** http://localhost:4201
- **Features:** Live examples of all components
- **Auto-reload:** Changes to library code are automatically reflected
- **Component showcase:** Interactive examples and documentation

### Unit Tests

Run the library's unit tests:

```bash
npm test
```

## Storybook

Run it locally with `npm run storybook` (http://localhost:6006).

The `Storybook` workflow publishes it to GitHub Pages on every push to `main`.
It's meant for INBO developers: the pages carry `noindex, nofollow`, so
search engines leave them out, but anyone with the link can open them. Don't
put anything in a story that isn't already public in this repository.

Pages must be set to deploy from GitHub Actions once: **Settings → Pages →
Source: GitHub Actions**.

## Typography and fonts

The fonts and type scale follow the
[Vlaanderen Design System web components](https://docs.digitaal.vlaanderen.be/vlaanderen-design-system/web-components/latest/).
Use that Storybook as the reference, not the vlaanderen.be website, which can
lag behind the code.

- Fonts: `projects/ng-inbo/assets/fonts/`, registered in
  `styles/inbo-theme/partials/_flanders-fonts.scss`.
- Type scale: `styles/inbo-theme/partials/_typography.scss`. The Material
  config covers h1–h3, body, caption and button; `flanders-typography-overrides()`
  covers h4–h6, mobile sizes and the dialog, card and toolbar titles. Button
  labels are 400 on purpose, not the design system's 500.
- Buttons: `styles/inbo-theme/partials/_buttons.scss` sets the design system
  shape with INBO colours.
- Status colours for messages, tags and notifications:
  `styles/inbo-theme/partials/_status.scss`. Info and error come from the INBO
  palette, success and warning from the design system.
- Usage docs for consumers: `projects/ng-inbo/README.md` and the
  **Fundamentals/Typography** story. Update both when values change.

To check for changes after a design system release:

1. Open the **Components/Typography** story in their Storybook at 1280px and
   639px wide, and compare the computed `font-size`, `line-height`,
   `font-weight` and `font-family` of `h1`–`h6`, `p`, `th` and `td` with ours.
2. Compare form fields and buttons the same way. Material uses one level for
   body text and form fields, so keep body levels at the size their inputs use.
3. To update the fonts, copy the `.woff2` files their Storybook loads (listed
   in the `@font-face` rules of its `iframe-*.css`). Their file names contain a
   build hash; rename them to the names in `_flanders-fonts.scss`.

## Common Issues

### Build Errors

- **Angular version mismatch:** Ensure host app uses Angular 22.x
- **Peer dependencies:** Install missing peer dependencies in host app
- **Build cache:** Clear `dist/` and `node_modules/.cache` if builds are stale

### Linking Issues

- **Module not found:** Rebuild the library after changes
- **Conflicting versions:** Use exact Angular versions in both library and host
- **Cache problems:** Run `npm unlink` and re-link if needed

## Notes

When installing from a local folder, npm doesn't automatically install transitive dependencies. The `install-local-dependencies` tool solves this by installing the library's dependencies in the host application.
