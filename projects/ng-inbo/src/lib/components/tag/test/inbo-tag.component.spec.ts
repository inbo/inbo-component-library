import { TestBed } from '@angular/core/testing';
import { InboTagComponent } from '../inbo-tag.component';

describe('InboTagComponent', () => {
  it('shows the status as a class', () => {
    const fixture = TestBed.createComponent(InboTagComponent);
    fixture.componentRef.setInput('status', 'success');
    fixture.detectChanges();

    const classes = (fixture.nativeElement as HTMLElement).classList;
    expect(classes).toContain('inbo-tag');
    expect(classes).toContain('inbo-tag--success');
  });

  it('defaults to info', () => {
    const fixture = TestBed.createComponent(InboTagComponent);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).classList).toContain(
      'inbo-tag--info'
    );
  });
});
