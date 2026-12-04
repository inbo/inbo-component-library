import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import type { Meta, StoryObj } from '@storybook/angular-vite';

@Component({
  selector: 'inbo-buttons-specimen',
  imports: [MatButtonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      padding: 32px 40px 64px;
      max-width: 880px;
    }

    .row {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin: 8px 0 32px;
    }

    .note {
      color: rgba(0, 0, 0, 0.6);
      margin: 0;
      max-width: 62ch;
    }
  `,
  template: `
    <h1>Buttons</h1>
    <p class="note">
      Use Material's buttons; the theme gives them the Vlaanderen Design System
      shape. Pick the variant by how important the action is, use one primary
      action per view, and use <code>color="warn"</code> for destructive
      actions.
    </p>

    <h2>Primary</h2>
    <p class="note">
      <code>mat-flat-button color="primary"</code>. The main action, such as
      "Opslaan".
    </p>
    <div class="row">
      <button mat-flat-button color="primary">Opslaan</button>
      <button mat-flat-button color="primary" disabled>Opslaan</button>
      <button mat-flat-button color="warn">Verwijderen</button>
    </div>

    <h2>Secondary</h2>
    <p class="note">
      <code>mat-stroked-button</code>, primary-coloured without a
      <code>color</code>. Alternative actions next to a primary one.
    </p>
    <div class="row">
      <button mat-stroked-button>Exporteren</button>
      <button mat-stroked-button disabled>Exporteren</button>
      <button mat-stroked-button color="warn">Verwijderen</button>
    </div>

    <h2>Tertiary</h2>
    <p class="note">
      <code>mat-button</code>. Low-emphasis actions, such as "Annuleren" in a
      dialog.
    </p>
    <div class="row">
      <button mat-button>Annuleren</button>
      <button mat-button disabled>Annuleren</button>
    </div>

    <h2>Icon only</h2>
    <p class="note">
      <code>mat-icon-button</code>. Always add an <code>aria-label</code>.
    </p>
    <div class="row">
      <button mat-icon-button aria-label="Bewerken">
        <mat-icon>edit</mat-icon>
      </button>
      <button mat-icon-button aria-label="Verwijderen">
        <mat-icon>delete</mat-icon>
      </button>
    </div>

    <h2>Raised</h2>
    <p class="note">
      <code>mat-raised-button</code>. Don't use it in new code. It has no shadow
      in this theme, so it looks like a flat button, or like an outlined button
      without a colour.
    </p>
    <div class="row">
      <button mat-raised-button color="primary">Opslaan</button>
      <button mat-raised-button>Exporteren</button>
    </div>
  `,
})
class ButtonsSpecimenComponent {}

const meta: Meta<ButtonsSpecimenComponent> = {
  title: 'Fundamentals/Buttons',
  component: ButtonsSpecimenComponent,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const Variants: StoryObj<ButtonsSpecimenComponent> = {};
