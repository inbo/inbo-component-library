import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { INBO_STATUS_ICONS, InboStatus } from '../status/inbo-status.model';

/**
 * A message in the page, such as "Er zijn geen resultaten" or a validation
 * summary above a form. Warnings and errors are announced to screen readers
 * straight away.
 *
 * Put buttons or links for the message in an element with the
 * `inboMessageActions` attribute.
 */
@Component({
  selector: 'inbo-message',
  templateUrl: 'inbo-message.component.html',
  styleUrls: ['inbo-message.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [MatIcon, MatIconButton],
  host: {
    '[class]': '"inbo-message inbo-message--" + status()',
    '[attr.role]': 'role()',
    '[hidden]': 'closed()',
  },
})
export class InboMessageComponent {
  readonly status = input<InboStatus>('info');
  readonly heading = input<string>();
  readonly closable = input(false);
  /** Set to false when the message is already inside a live region. */
  readonly live = input(true);

  readonly closeButtonClick = output<void>();

  protected readonly closed = signal(false);
  protected readonly icon = computed(() => INBO_STATUS_ICONS[this.status()]);
  protected readonly role = computed(() => {
    if (!this.live()) {
      return null;
    }
    return this.status() === 'warning' || this.status() === 'error'
      ? 'alert'
      : 'status';
  });

  close(): void {
    this.closed.set(true);
    this.closeButtonClick.emit();
  }
}
