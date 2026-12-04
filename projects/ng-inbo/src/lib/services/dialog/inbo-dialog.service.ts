import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { map, Observable } from 'rxjs';
import { InboSimpleMessageDialogComponent } from '../../components/dialogs/simple-message-dialog/inbo-simple-message-dialog.component';
import { SimpleMessageDialogData } from '../../components/dialogs/simple-message-dialog/simple-message-dialog-data.model';

@Injectable({ providedIn: 'root' })
export class InboDialogService {
  private readonly dialog = inject(MatDialog);

  /**
   * Asks the user to confirm an action. Emits true when they continue, and
   * false when they cancel or close the dialog in any other way.
   */
  confirm(data: SimpleMessageDialogData): Observable<boolean> {
    return this.dialog
      .open<InboSimpleMessageDialogComponent, SimpleMessageDialogData, boolean>(
        InboSimpleMessageDialogComponent,
        {
          data,
          width: '480px',
          maxWidth: 'calc(100vw - 32px)',
          autoFocus: 'dialog',
        }
      )
      .afterClosed()
      .pipe(map(result => result === true));
  }
}
