import { MatButton } from '@angular/material/button';
import { provideRouter, withDisabledInitialNavigation } from '@angular/router';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { applicationConfig, moduleMetadata } from '@storybook/angular-vite';
import { InboBreadcrumbComponent } from '../breadcrumb/inbo-breadcrumb.component';
import { InboPageComponent } from './inbo-page.component';

const meta: Meta<InboPageComponent> = {
  title: 'Components/Page',
  component: InboPageComponent,
  decorators: [
    applicationConfig({
      providers: [provideRouter([], withDisabledInitialNavigation())],
    }),
    moduleMetadata({ imports: [InboBreadcrumbComponent, MatButton] }),
  ],
  parameters: { layout: 'fullscreen' },
  args: {
    pageTitle: 'Bezoeken',
    pageSubtitle: 'Alle bezoeken die je hebt ingevoerd',
    appearance: 'plain',
  },
  argTypes: {
    appearance: { control: 'inline-radio', options: ['plain', 'card'] },
  },
  render: args => ({
    props: {
      ...args,
      breadcrumb: [
        { name: 'Mijn Flora', url: ['waarnemingen'] },
        { name: 'Bezoeken' },
      ],
    },
    template: `
      <div style="background: #f9fafb; min-height: 100vh">
        <inbo-page [pageTitle]="pageTitle" [pageSubtitle]="pageSubtitle" [appearance]="appearance">
          <inbo-breadcrumb inboPageBreadcrumb [items]="breadcrumb" />
          <div inboPageActions>
            <button mat-stroked-button color="primary">Exporteren</button>
            <button mat-flat-button color="primary">Nieuw bezoek</button>
          </div>
          <p>De inhoud van de pagina.</p>
        </inbo-page>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<InboPageComponent>;

export const Default: Story = {};

export const Card: Story = {
  args: { appearance: 'card' },
};

export const TitleOnly: Story = {
  args: { pageSubtitle: undefined },
  render: args => ({
    props: args,
    template: `
      <inbo-page [pageTitle]="pageTitle">
        <p>De inhoud van de pagina.</p>
      </inbo-page>
    `,
  }),
};

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile2' } },
};
