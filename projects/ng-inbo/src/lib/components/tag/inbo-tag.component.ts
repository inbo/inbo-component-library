import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { InboStatus } from '../status/inbo-status.model';

/**
 * A short label for a status, such as "Gevalideerd" or "Concept". Use
 * `status` for the colour; the text has to make sense without it.
 */
@Component({
  selector: 'inbo-tag',
  template: '<ng-content />',
  styleUrls: ['inbo-tag.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  host: {
    '[class]': '"inbo-tag inbo-tag--" + status()',
  },
})
export class InboTagComponent {
  readonly status = input<InboStatus>('info');
}
