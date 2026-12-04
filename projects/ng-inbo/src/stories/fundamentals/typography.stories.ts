import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import type { Meta, StoryObj } from '@storybook/angular-vite';

interface TypeLevel {
  token: string;
  html: string;
  cssClass: string;
  size: string;
  lineHeight: string;
  weight: string;
  usedFor: string;
  sample: string;
}

@Component({
  selector: 'inbo-typography-specimen',
  imports: [MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'typography-specimen' },
  styles: `
    :host {
      display: block;
      padding: 32px 40px 64px;
      max-width: 880px;
    }

    .lede {
      max-width: 62ch;
      margin: 0 0 8px;
    }

    .note {
      max-width: 62ch;
      margin: 0 0 40px;
      color: rgba(0, 0, 0, 0.6);
    }

    .level {
      padding: 28px 0;
      border-top: 1px solid rgba(0, 0, 0, 0.12);
    }

    .sample {
      margin: 0 0 12px;
    }

    .lede code,
    .note code,
    .meta dd {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 20px;
      margin: 0;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      line-height: 1.5;
      color: rgba(0, 0, 0, 0.6);
    }

    .meta div {
      display: flex;
      gap: 6px;
      white-space: nowrap;
    }

    .meta dt {
      display: inline;
      font-weight: 500;
    }

    .meta dd {
      display: inline;
      margin: 0;
    }
  `,
  template: `
    <p class="mat-body-1 lede">
      Flanders Art Serif for h1–h3, Flanders Art Sans for everything else, as
      declared in <code>_typography.scss</code>. These are the live Material
      classes the theme emits — not a mock.
    </p>
    <p class="mat-caption note">
      Source: Vlaanderen Design System web components. Headings shrink below
      768px wide. Body levels stay at 16px because Material also uses them for
      form fields, menus and table cells; table headers use
      <code>subtitle-2</code>.
    </p>

    @for (level of levels; track level.token) {
      <article class="level">
        @if (level.token === 'button') {
          <p class="sample">
            <button mat-flat-button color="primary" type="button">
              {{ level.sample }}
            </button>
          </p>
        } @else {
          <p [class]="'sample ' + level.cssClass">{{ level.sample }}</p>
        }
        <dl class="meta">
          <div>
            <dt>token</dt>
            <dd>{{ level.token }}</dd>
          </div>
          <div>
            <dt>class</dt>
            <dd>.{{ level.cssClass }}</dd>
          </div>
          <div>
            <dt>html</dt>
            <dd>{{ level.html }}</dd>
          </div>
          <div>
            <dt>size</dt>
            <dd>{{ level.size }} / {{ level.lineHeight }}</dd>
          </div>
          <div>
            <dt>weight</dt>
            <dd>{{ level.weight }}</dd>
          </div>
          <div>
            <dt>used for</dt>
            <dd>{{ level.usedFor }}</dd>
          </div>
        </dl>
      </article>
    }
  `,
})
export class TypographySpecimen {
  readonly levels: Array<TypeLevel> = [
    {
      token: 'headline-5',
      html: 'h1',
      cssClass: 'mat-headline-5',
      size: '40px (32px mobile)',
      lineHeight: '1.2',
      weight: '500 serif',
      usedFor: 'Page title',
      sample: 'Instituut voor Natuur- en Bosonderzoek',
    },
    {
      token: 'headline-6',
      html: 'h2',
      cssClass: 'mat-headline-6',
      size: '32px (26px mobile)',
      lineHeight: '1.2',
      weight: '500 serif',
      usedFor: 'Section title',
      sample: 'Instituut voor Natuur- en Bosonderzoek',
    },
    {
      token: 'subtitle-1',
      html: 'h3',
      cssClass: 'mat-subtitle-1',
      size: '26px (22px mobile)',
      lineHeight: '1.2',
      weight: '500 serif',
      usedFor: 'Subsection',
      sample: 'Instituut voor Natuur- en Bosonderzoek',
    },
    {
      token: 'h4',
      html: 'h4',
      cssClass: 'mat-h4',
      size: '22px (20px mobile)',
      lineHeight: '1.2',
      weight: '500',
      usedFor: 'Minor heading, dialog title',
      sample: 'Instituut voor Natuur- en Bosonderzoek',
    },
    {
      token: 'h5',
      html: 'h5',
      cssClass: 'mat-h5',
      size: '20px (18px mobile)',
      lineHeight: '1.2',
      weight: '500',
      usedFor: 'Minor heading',
      sample: 'Instituut voor Natuur- en Bosonderzoek',
    },
    {
      token: 'h6',
      html: 'h6',
      cssClass: 'mat-h6',
      size: '18px (16px mobile)',
      lineHeight: '1.2',
      weight: '500',
      usedFor: 'Minor heading',
      sample: 'Instituut voor Natuur- en Bosonderzoek',
    },
    {
      token: 'subtitle-2',
      html: 'th',
      cssClass: 'mat-subtitle-2',
      size: '16px',
      lineHeight: '1.5',
      weight: '500',
      usedFor: 'Table header, strong body',
      sample: 'Instituut voor Natuur- en Bosonderzoek',
    },
    {
      token: 'body-1',
      html: 'input',
      cssClass: 'mat-body-1',
      size: '16px',
      lineHeight: '1.5',
      weight: '400',
      usedFor: 'Form fields, menus, options',
      sample:
        'De visstand in Vlaamse waterlopen wordt opgevolgd via gestandaardiseerde afvissingen.',
    },
    {
      token: 'body-2',
      html: 'p',
      cssClass: 'mat-body-2',
      size: '16px',
      lineHeight: '1.5',
      weight: '400',
      usedFor: 'Default body, table cell',
      sample:
        'De visstand in Vlaamse waterlopen wordt opgevolgd via gestandaardiseerde afvissingen.',
    },
    {
      token: 'caption',
      html: 'small',
      cssClass: 'mat-caption',
      size: '14px',
      lineHeight: '1.5',
      weight: '400',
      usedFor: 'Hints, errors, tooltips',
      sample:
        'De visstand in Vlaamse waterlopen wordt opgevolgd via gestandaardiseerde afvissingen.',
    },
    {
      token: 'button',
      html: 'button, a',
      cssClass: 'mat-flat-button',
      size: '16px',
      lineHeight: '1.25',
      weight: '400',
      usedFor: 'Buttons and anchors',
      sample: 'Nieuwe waarneming',
    },
  ];
}

const meta: Meta<TypographySpecimen> = {
  title: 'Fundamentals/Typography',
  component: TypographySpecimen,
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;

type Story = StoryObj<TypographySpecimen>;

export const Scale: Story = {};
