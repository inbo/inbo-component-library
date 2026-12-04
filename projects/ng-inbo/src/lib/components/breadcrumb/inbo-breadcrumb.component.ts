import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

export interface InboBreadcrumbItem {
  name: string;
  /** Router commands or path. Leave it out for the current page. */
  url?: Array<string> | string;
}

/**
 * Shows where the current page sits, such as "Bezoeken > Bezoek 123". The
 * last item is the current page and is not a link.
 */
@Component({
  selector: 'inbo-breadcrumb',
  templateUrl: 'inbo-breadcrumb.component.html',
  styleUrls: ['inbo-breadcrumb.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [MatIcon, RouterLink],
})
export class InboBreadcrumbComponent {
  readonly items = input.required<Array<InboBreadcrumbItem>>();
  readonly ariaLabel = input('Kruimelpad');
}
