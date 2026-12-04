import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { InboBreadcrumbComponent } from '../inbo-breadcrumb.component';

describe('InboBreadcrumbComponent', () => {
  it('links every item except the current page', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(InboBreadcrumbComponent);
    fixture.componentRef.setInput('items', [
      { name: 'Mijn Flora', url: ['waarnemingen'] },
      { name: 'Bezoeken', url: '/waarnemingen/bezoeken' },
      { name: 'Bezoek 1234', url: ['waarnemingen', 'bezoeken', '1234'] },
    ]);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    const links = Array.from(element.querySelectorAll('a'));
    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '/waarnemingen',
      '/waarnemingen/bezoeken',
    ]);

    const current = element.querySelector('[aria-current="page"]');
    expect(current?.textContent).toBe('Bezoek 1234');
    expect(element.querySelector('nav')?.getAttribute('aria-label')).toBe(
      'Kruimelpad'
    );
    expect(element.querySelectorAll('.inbo-breadcrumb__separator').length).toBe(
      2
    );
  });
});
