import type { Meta, StoryObj } from '@storybook/angular-vite';
import { InboTagComponent } from './inbo-tag.component';

const meta: Meta<InboTagComponent> = {
  title: 'Components/Tag',
  component: InboTagComponent,
  args: { status: 'info' },
  argTypes: {
    status: {
      control: 'inline-radio',
      options: ['info', 'success', 'warning', 'error'],
    },
  },
  render: args => ({
    props: args,
    template: `<inbo-tag [status]="status">Concept</inbo-tag>`,
  }),
};

export default meta;
type Story = StoryObj<InboTagComponent>;

export const Default: Story = {};

export const AllStatuses: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <inbo-tag status="info">Concept</inbo-tag>
        <inbo-tag status="success">Gevalideerd</inbo-tag>
        <inbo-tag status="warning">Te controleren</inbo-tag>
        <inbo-tag status="error">Afgekeurd</inbo-tag>
      </div>
    `,
  }),
};

export const InText: Story = {
  render: () => ({
    template: `<p>Bezoek 1234 <inbo-tag status="success">Gevalideerd</inbo-tag></p>`,
  }),
};
