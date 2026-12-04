import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { InboDialogService } from './dialog/inbo-dialog.service';
import { InboNotificationService } from './notification/inbo-notification.service';

@Component({
  selector: 'inbo-feedback-demo',
  imports: [MatButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      padding: 24px;
    }

    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 24px;
    }
  `,
  template: `
    <h2>Notifications</h2>
    <div class="row">
      <button
        mat-stroked-button
        color="primary"
        (click)="notifications.success('Bezoek opgeslagen.')">
        Success
      </button>
      <button
        mat-stroked-button
        color="primary"
        (click)="notifications.info('Je kaartlagen worden geladen.')">
        Info
      </button>
      <button
        mat-stroked-button
        color="primary"
        (click)="
          notifications.warning(
            'Je bent offline. Wijzigingen worden later verstuurd.',
            { heading: 'Offline' }
          )
        ">
        Warning
      </button>
      <button
        mat-stroked-button
        color="primary"
        (click)="
          notifications.error('Het bezoek kon niet worden opgeslagen.', {
            heading: 'Niet opgeslagen',
          })
        ">
        Error
      </button>
    </div>

    <h2>Confirm</h2>
    <div class="row">
      <button mat-stroked-button color="primary" (click)="confirm(false)">
        Bevestigen
      </button>
      <button mat-stroked-button color="warn" (click)="confirm(true)">
        Verwijderen
      </button>
    </div>
    <p>Laatste antwoord: {{ answer() }}</p>
  `,
})
class FeedbackDemoComponent {
  protected readonly notifications = inject(InboNotificationService);
  private readonly dialogs = inject(InboDialogService);
  protected readonly answer = signal('-');

  confirm(destructive: boolean): void {
    this.dialogs
      .confirm(
        destructive
          ? {
              title: 'Bezoek verwijderen?',
              message: 'Je kan dit niet ongedaan maken.',
              continueButtonText: 'Verwijderen',
              destructive: true,
            }
          : {
              title: 'Bezoek versturen?',
              message:
                'Na het versturen kan je het bezoek niet meer aanpassen.',
              continueButtonText: 'Versturen',
            }
      )
      .subscribe(confirmed => this.answer.set(String(confirmed)));
  }
}

const meta: Meta<FeedbackDemoComponent> = {
  title: 'Services/Notifications and confirm',
  component: FeedbackDemoComponent,
  tags: ['!autodocs'],
};

export default meta;

export const Demo: StoryObj<FeedbackDemoComponent> = {};
