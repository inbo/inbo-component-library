import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { InboNotificationComponent } from '../../../components/notification/inbo-notification.component';
import { InboNotificationService } from '../inbo-notification.service';

describe('InboNotificationService', () => {
  let service: InboNotificationService;
  let snackBar: MatSnackBar;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideNoopAnimations()] });
    service = TestBed.inject(InboNotificationService);
    snackBar = TestBed.inject(MatSnackBar);
  });

  afterEach(() => snackBar.dismiss());

  it('opens a success notification in the bottom right for 5 seconds', () => {
    const open = spyOn(snackBar, 'openFromComponent').and.callThrough();

    service.success('Bezoek opgeslagen.');

    expect(open).toHaveBeenCalledWith(
      InboNotificationComponent,
      jasmine.objectContaining({
        data: {
          status: 'success',
          message: 'Bezoek opgeslagen.',
          heading: undefined,
        },
        duration: 5000,
        horizontalPosition: 'end',
        verticalPosition: 'bottom',
        panelClass: 'inbo-notification-panel',
        politeness: 'polite',
      })
    );
  });

  it('keeps errors open longer and announces them straight away', () => {
    const open = spyOn(snackBar, 'openFromComponent').and.callThrough();

    service.error('Niet opgeslagen.', { heading: 'Fout' });

    expect(open).toHaveBeenCalledWith(
      InboNotificationComponent,
      jasmine.objectContaining({
        data: { status: 'error', message: 'Niet opgeslagen.', heading: 'Fout' },
        duration: 10000,
        politeness: 'assertive',
      })
    );
  });

  it('uses the given duration', () => {
    const open = spyOn(snackBar, 'openFromComponent').and.callThrough();

    service.warning('Offline.', { duration: 0 });

    expect(open).toHaveBeenCalledWith(
      InboNotificationComponent,
      jasmine.objectContaining({ duration: 0 })
    );
  });

  it('shows the message and closes with the close button', () => {
    const ref = service.info('Kaartlagen laden.');
    const dismissed = spyOn(ref, 'dismiss');
    TestBed.tick();

    const panel = document.querySelector<HTMLElement>(
      '.inbo-notification-panel'
    );
    expect(panel?.textContent).toContain('Kaartlagen laden.');

    panel?.querySelector<HTMLButtonElement>('.inbo-message__close')?.click();
    TestBed.tick();

    expect(dismissed).toHaveBeenCalled();
  });
});
