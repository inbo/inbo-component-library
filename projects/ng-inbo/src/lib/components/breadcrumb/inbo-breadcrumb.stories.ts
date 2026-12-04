import { provideRouter, withDisabledInitialNavigation } from '@angular/router';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { applicationConfig } from '@storybook/angular-vite';
import { InboBreadcrumbComponent } from './inbo-breadcrumb.component';

const meta: Meta<InboBreadcrumbComponent> = {
  title: 'Components/Breadcrumb',
  component: InboBreadcrumbComponent,
  decorators: [
    applicationConfig({
      providers: [provideRouter([], withDisabledInitialNavigation())],
    }),
  ],
};

export default meta;
type Story = StoryObj<InboBreadcrumbComponent>;

export const Default: Story = {
  args: {
    items: [
      { name: 'Mijn Flora', url: ['waarnemingen'] },
      { name: 'Bezoeken', url: ['waarnemingen', 'bezoeken'] },
      { name: 'Bezoek 1234' },
    ],
  },
};

export const TwoLevels: Story = {
  args: {
    items: [{ name: 'Adviezen', url: ['adviezen'] }, { name: 'Advies 42' }],
  },
};
