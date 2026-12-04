import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InboStatus } from '../../status/inbo-status.model';
import { InboMessageComponent } from '../inbo-message.component';

@Component({
  standalone: true,
  imports: [InboMessageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <inbo-message
      [status]="status()"
      [heading]="heading()"
      [closable]="closable()"
      [live]="live()"
      (closeButtonClick)="closes = closes + 1">
      Er zijn geen resultaten.
      <button inboMessageActions class="projected-action">Opnieuw</button>
    </inbo-message>
  `,
})
class TestHostComponent {
  readonly status = signal<InboStatus>('info');
  readonly heading = signal<string | undefined>(undefined);
  readonly closable = signal(false);
  readonly live = signal(true);
  closes = 0;
}

describe('InboMessageComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;

  const message = (): HTMLElement =>
    fixture.nativeElement.querySelector('inbo-message');

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [TestHostComponent] });
    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('shows the content, the info icon and the actions', () => {
    expect(message().classList).toContain('inbo-message--info');
    expect(message().textContent).toContain('Er zijn geen resultaten.');
    expect(message().querySelector('mat-icon')?.textContent).toBe('info');
    expect(
      message().querySelector('.inbo-message__actions .projected-action')
    ).not.toBeNull();
    expect(message().querySelector('.inbo-message__heading')).toBeNull();
  });

  it('shows the heading when set', () => {
    host.heading.set('Geen resultaten');
    fixture.detectChanges();

    expect(message().querySelector('.inbo-message__heading')?.textContent).toBe(
      'Geen resultaten'
    );
  });

  it('uses role status for info and success, and alert for warning and error', () => {
    expect(message().getAttribute('role')).toBe('status');

    host.status.set('error');
    fixture.detectChanges();

    expect(message().getAttribute('role')).toBe('alert');
    expect(message().classList).toContain('inbo-message--error');
    expect(message().querySelector('mat-icon')?.textContent).toBe('error');
  });

  it('has no role when live is false', () => {
    host.live.set(false);
    fixture.detectChanges();

    expect(message().hasAttribute('role')).toBeFalse();
  });

  it('hides itself and emits when closed', () => {
    expect(message().querySelector('.inbo-message__close')).toBeNull();

    host.closable.set(true);
    fixture.detectChanges();
    message().querySelector<HTMLButtonElement>('.inbo-message__close')?.click();
    fixture.detectChanges();

    expect(host.closes).toBe(1);
    expect(message().hidden).toBeTrue();
  });
});
