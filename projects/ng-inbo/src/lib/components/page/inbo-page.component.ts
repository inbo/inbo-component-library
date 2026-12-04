import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * The frame of a page: an optional breadcrumb, the page title (h1), an
 * optional subtitle, actions next to the title and the content.
 *
 * - Put an `inbo-breadcrumb` in an element with `inboPageBreadcrumb`.
 * - Put buttons next to the title in an element with `inboPageActions`.
 * - Set `--inbo-page-max-width` to change the width (default 1000px).
 */
@Component({
  selector: 'inbo-page',
  templateUrl: 'inbo-page.component.html',
  styleUrls: ['inbo-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  host: {
    '[class.inbo-page--card]': 'appearance() === "card"',
  },
})
export class InboPageComponent {
  readonly pageTitle = input.required<string>();
  readonly pageSubtitle = input<string>();
  /** `card` puts the page on a white surface with a shadow. */
  readonly appearance = input<'plain' | 'card'>('plain');
}
