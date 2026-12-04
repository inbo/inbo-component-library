import { inject, Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';
import {
  InboNotificationComponent,
  InboNotificationData,
} from '../../components/notification/inbo-notification.component';
import { InboStatus } from '../../components/status/inbo-status.model';

export interface InboNotificationOptions {
  heading?: string;
  /** Milliseconds before it closes. 0 keeps it open until the user closes it. */
  duration?: number;
}

const DEFAULT_DURATIONS: Readonly<Record<InboStatus, number>> = {
  info: 5000,
  success: 5000,
  warning: 10000,
  error: 10000,
};

/**
 * Shows short feedback in the bottom right corner, such as "Bezoek opgeslagen".
 * Use `inbo-message` for anything the user needs to read or act on.
 */
@Injectable({ providedIn: 'root' })
export class InboNotificationService {
  private readonly snackBar = inject(MatSnackBar);

  info(
    message: string,
    options?: InboNotificationOptions
  ): MatSnackBarRef<InboNotificationComponent> {
    return this.show('info', message, options);
  }

  success(
    message: string,
    options?: InboNotificationOptions
  ): MatSnackBarRef<InboNotificationComponent> {
    return this.show('success', message, options);
  }

  warning(
    message: string,
    options?: InboNotificationOptions
  ): MatSnackBarRef<InboNotificationComponent> {
    return this.show('warning', message, options);
  }

  error(
    message: string,
    options?: InboNotificationOptions
  ): MatSnackBarRef<InboNotificationComponent> {
    return this.show('error', message, options);
  }

  private show(
    status: InboStatus,
    message: string,
    options: InboNotificationOptions = {}
  ): MatSnackBarRef<InboNotificationComponent> {
    return this.snackBar.openFromComponent<
      InboNotificationComponent,
      InboNotificationData
    >(InboNotificationComponent, {
      data: { status, message, heading: options.heading },
      duration: options.duration ?? DEFAULT_DURATIONS[status],
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
      panelClass: 'inbo-notification-panel',
      politeness:
        status === 'warning' || status === 'error' ? 'assertive' : 'polite',
    });
  }
}
