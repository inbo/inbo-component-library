# @inbo/ng-inbo

The official Angular component library for INBO, providing a consistent design
system and reusable components.

## Using the library

See the [package README](projects/ng-inbo/README.md) for installation, setup,
typography and the upgrade notes. In short:

```bash
ng add @inbo/ng-inbo --projectName <project-name>
```

```typescript
import { provideNgInboCore } from '@inbo/ng-inbo';

export const appConfig: ApplicationConfig = {
  providers: [provideNgInboCore({ apiUrl: environment.apiUrl })],
};
```

```scss
@use '@inbo/ng-inbo/styles/inbo-theme/inbo-theme';
```

```html
<body class="mat-typography"></body>
```

## Documentation

- [Package README](projects/ng-inbo/README.md)
- [Installing and releasing](docs/installing-and-releasing.md)
- [Development](docs/development.md)

## Version Compatibility

| ng-inbo | Angular | Node.js |
| ------- | ------- | ------- |
| 6.x     | 22.x    | 22.x    |
| 5.x     | 22.x    | 22.x    |
| 4.x     | 21.x    | 22.x    |
| 3.x     | 20.x    | 22.x    |
| 2.x     | 20.x    | 22.x    |
| 1.x     | 17.x    | 18+     |
