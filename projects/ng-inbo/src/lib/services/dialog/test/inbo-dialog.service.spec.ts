import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { firstValueFrom } from 'rxjs';
import { InboDialogService } from '../inbo-dialog.service';

describe('InboDialogService', () => {
  let service: InboDialogService;

  const buttons = (): Array<HTMLButtonElement> =>
    Array.from(
      document.querySelectorAll<HTMLButtonElement>(
        'mat-dialog-container .action-buttons button'
      )
    );

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideNoopAnimations()] });
    service = TestBed.inject(InboDialogService);
  });

  afterEach(() => TestBed.inject(MatDialog).closeAll());

  it('emits true when the user continues', async () => {
    const result = firstValueFrom(
      service.confirm({ title: 'Versturen?', message: 'Zeker?' })
    );
    TestBed.tick();

    const [cancel, continueButton] = buttons();
    expect(cancel.textContent?.trim()).toBe('Annuleren');
    expect(continueButton.textContent?.trim()).toBe('Ok');
    continueButton.click();

    expect(await result).toBeTrue();
  });

  it('emits false when the user cancels', async () => {
    const result = firstValueFrom(
      service.confirm({ title: 'Versturen?', message: 'Zeker?' })
    );
    TestBed.tick();

    buttons()[0].click();

    expect(await result).toBeFalse();
  });

  it('hides the cancel button and marks destructive actions', () => {
    service
      .confirm({
        title: 'Verwijderen?',
        message: 'Je kan dit niet ongedaan maken.',
        continueButtonText: 'Verwijderen',
        hideCancelButtonText: true,
        destructive: true,
      })
      .subscribe();
    TestBed.tick();

    const [continueButton] = buttons();
    expect(buttons().length).toBe(1);
    expect(continueButton.textContent?.trim()).toBe('Verwijderen');
    expect(continueButton.classList).toContain('mat-warn');
  });
});
