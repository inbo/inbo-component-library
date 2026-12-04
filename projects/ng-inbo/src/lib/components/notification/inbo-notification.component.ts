import {
  ChangeDetectionStrategy,
  Component,
  inject,
  ViewEncapsulation,
} from '@angular/core';
import {
  MAT_SNACK_BAR_DATA,
  MatSnackBarRef,
} from '@angular/material/snack-bar';
import { InboMessageComponent } from '../message/inbo-message.component';
import { InboStatus } from '../status/inbo-status.model';

export interface InboNotificationData {
  status: InboStatus;
  message: string;
  heading?: string;
}

@Component({
  selector: 'inbo-notification',
  template: `
    <inbo-message
      [status]="data.status"
      [heading]="data.heading"
      [live]="false"
      [closable]="true"
      (closeButtonClick)="snackBarRef.dismiss()">
      {{ data.message }}
    </inbo-message>
  `,
  styleUrls: ['inbo-notification.component.scss'],
  // The styles reach the snack bar container around this component.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [InboMessageComponent],
})
export class InboNotificationComponent {
  protected readonly data = inject<InboNotificationData>(MAT_SNACK_BAR_DATA);
  protected readonly snackBarRef = inject(MatSnackBarRef);
}
