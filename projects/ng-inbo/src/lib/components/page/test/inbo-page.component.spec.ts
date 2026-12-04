import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InboPageComponent } from '../inbo-page.component';

@Component({
  standalone: true,
  imports: [InboPageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <inbo-page
      pageTitle="Bezoeken"
      [pageSubtitle]="subtitle()"
      [appearance]="appearance()">
      <span inboPageBreadcrumb class="projected-breadcrumb">Kruimelpad</span>
      <button inboPageActions class="projected-action">Nieuw</button>
      <p class="projected-content">Inhoud</p>
    </inbo-page>
  `,
})
class TestHostComponent {
  readonly subtitle = signal<string | undefined>(undefined);
  readonly appearance = signal<'plain' | 'card'>('plain');
}

describe('InboPageComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let page: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [TestHostComponent] });
    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    page = fixture.nativeElement.querySelector('inbo-page');
  });

  it('shows the title as h1 and projects each slot in its place', () => {
    expect(page.querySelector('h1')?.textContent).toBe('Bezoeken');
    expect(page.querySelector('.inbo-page__subtitle')).toBeNull();
    expect(
      page.querySelector('.inbo-page__breadcrumb .projected-breadcrumb')
    ).not.toBeNull();
    expect(
      page.querySelector('.inbo-page__actions .projected-action')
    ).not.toBeNull();
    expect(
      page.querySelector('.inbo-page__content .projected-content')
    ).not.toBeNull();
  });

  it('shows the subtitle and the card appearance when set', () => {
    fixture.componentInstance.subtitle.set('Alle bezoeken');
    fixture.componentInstance.appearance.set('card');
    fixture.detectChanges();

    expect(page.querySelector('.inbo-page__subtitle')?.textContent).toBe(
      'Alle bezoeken'
    );
    expect(page.classList).toContain('inbo-page--card');
  });
});
