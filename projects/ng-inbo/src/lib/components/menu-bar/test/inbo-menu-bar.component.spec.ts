import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Router } from '@angular/router';
import { InboMenuBarComponent } from '../inbo-menu-bar.component';
import { InboMenuItem, InboMenuLink } from '../menu-item.model';

@Component({ standalone: true, template: '' })
class EmptyPageComponent {}

@Component({
  standalone: true,
  imports: [InboMenuBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <inbo-menu-bar
      [menuItems]="menuItems()"
      [loggedInUserName]="userName()"
      [userMenuItems]="userMenuItems()"
      (loginButtonClick)="logins = logins + 1"
      (logoutButtonClick)="logouts = logouts + 1">
      <button inboMenuBarActions class="projected-action">Zoek</button>
    </inbo-menu-bar>
  `,
})
class TestHostComponent {
  readonly menuItems = signal<Array<InboMenuItem>>([
    { name: 'Home', url: [''] },
    { name: 'Invoeren', url: ['waarnemingen', 'invoer'] },
    {
      name: 'Mijn Flora',
      submenuItems: [{ name: 'Mijn bezoeken', url: ['waarnemingen'] }],
    },
    { name: 'Handleiding', url: 'https://example.org', externalLink: true },
  ]);
  readonly userName = signal<string | null>(null);
  readonly userMenuItems = signal<Array<InboMenuLink>>([
    { name: 'Profiel', url: ['profiel'] },
  ]);
  logins = 0;
  logouts = 0;
}

describe('InboMenuBarComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let router: Router;

  const element = (): HTMLElement => fixture.nativeElement;
  const query = (selector: string): HTMLElement | null =>
    element().querySelector(selector);
  const navLinks = (): Array<HTMLElement> =>
    Array.from(
      element().querySelectorAll('.inbo-menu-bar__nav .inbo-menu-bar__link')
    );
  const activeNames = (): Array<string> =>
    navLinks()
      .filter(link => link.classList.contains('inbo-menu-bar__link--active'))
      .map(link => link.textContent!.replace('expand_more', '').trim());

  async function navigate(url: string): Promise<void> {
    await router.navigateByUrl(url);
    fixture.detectChanges();
    await fixture.whenStable();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [
        provideNoopAnimations(),
        provideRouter([{ path: '**', component: EmptyPageComponent }]),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders links, groups and external links', () => {
    expect(navLinks().length).toBe(4);
    const external = navLinks()[3] as HTMLAnchorElement;
    expect(external.getAttribute('href')).toBe('https://example.org');
    expect(external.getAttribute('target')).toBe('_blank');
  });

  it('marks only the root link as active on the root url', async () => {
    await navigate('/');
    expect(activeNames()).toEqual(['Home']);
    expect(navLinks()[0].getAttribute('aria-current')).toBe('page');
  });

  it('marks the most specific link as active', async () => {
    await navigate('/waarnemingen/invoer');
    expect(activeNames()).toEqual(['Invoeren']);
  });

  it('marks a group as active when one of its links matches', async () => {
    await navigate('/waarnemingen/123');
    expect(activeNames()).toEqual(['Mijn Flora']);
  });

  it('marks nothing as active for an unknown url', async () => {
    await navigate('/profiel');
    expect(activeNames()).toEqual([]);
  });

  it('shows a login button without a user', () => {
    const login = query('.inbo-menu-bar__user .inbo-menu-bar__login')!;
    login.click();
    expect(host.logins).toBe(1);
  });

  it('shows the user name when signed in', () => {
    host.userName.set('jan peeters');
    fixture.detectChanges();
    expect(query('.inbo-menu-bar__user')!.textContent).toContain('Jan Peeters');
    expect(query('.inbo-menu-bar__user .inbo-menu-bar__login')).toBeNull();
  });

  it('projects actions', () => {
    expect(query('.inbo-menu-bar__end .projected-action')).not.toBeNull();
  });

  describe('mobile panel', () => {
    const toggle = (): HTMLButtonElement =>
      query('.inbo-menu-bar__toggle') as HTMLButtonElement;
    const panel = (): HTMLElement | null => query('.inbo-menu-bar__panel');

    function open(): void {
      toggle().click();
      fixture.detectChanges();
    }

    it('opens and closes with the toggle', () => {
      expect(panel()).toBeNull();
      expect(toggle().getAttribute('aria-expanded')).toBe('false');

      open();
      expect(panel()).not.toBeNull();
      expect(toggle().getAttribute('aria-expanded')).toBe('true');
      expect(toggle().getAttribute('aria-controls')).toBe(panel()!.id);

      open();
      expect(panel()).toBeNull();
    });

    it('closes on escape', () => {
      open();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      fixture.detectChanges();
      expect(panel()).toBeNull();
    });

    it('lists every link, including group links', () => {
      open();
      const names = Array.from(
        panel()!.querySelectorAll('.inbo-menu-bar__panel-link')
      ).map(link => link.textContent!.replace('open_in_new', '').trim());
      expect(names).toEqual([
        'Home',
        'Invoeren',
        'Mijn bezoeken',
        'Handleiding',
      ]);
    });

    it('closes after choosing a link', () => {
      open();
      (
        panel()!.querySelector('.inbo-menu-bar__panel-link') as HTMLElement
      ).click();
      fixture.detectChanges();
      expect(panel()).toBeNull();
    });

    it('shows user menu links and logout when signed in', () => {
      host.userName.set('jan');
      fixture.detectChanges();
      open();
      const user = panel()!.querySelector('.inbo-menu-bar__panel-user')!;
      expect(user.textContent).toContain('Profiel');
      (
        Array.from(user.querySelectorAll('button')).find(button =>
          button.textContent!.includes('Afmelden')
        ) as HTMLElement
      ).click();
      expect(host.logouts).toBe(1);
    });
  });
});
