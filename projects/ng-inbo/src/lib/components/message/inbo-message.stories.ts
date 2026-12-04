import { MatButton } from '@angular/material/button';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { InboMessageComponent } from './inbo-message.component';

const meta: Meta<InboMessageComponent> = {
  title: 'Components/Message',
  component: InboMessageComponent,
  decorators: [moduleMetadata({ imports: [MatButton] })],
  args: { status: 'info', closable: false },
  argTypes: {
    status: {
      control: 'inline-radio',
      options: ['info', 'success', 'warning', 'error'],
    },
  },
  render: args => ({
    props: args,
    template: `
      <inbo-message [status]="status" [heading]="heading" [closable]="closable">
        Er zijn geen waarnemingen voor dit hok.
      </inbo-message>
    `,
  }),
};

export default meta;
type Story = StoryObj<InboMessageComponent>;

export const Default: Story = {};

export const WithHeading: Story = {
  args: { heading: 'Geen resultaten' },
};

export const AllStatuses: Story = {
  render: () => ({
    template: `
      <div style="display: grid; gap: 16px; max-width: 720px">
        <inbo-message status="info" heading="Info">Je kan dit bezoek nog aanpassen tot het gevalideerd is.</inbo-message>
        <inbo-message status="success" heading="Opgeslagen">Je bezoek is opgeslagen.</inbo-message>
        <inbo-message status="warning" heading="Let op">Je bent offline. Wijzigingen worden later verstuurd.</inbo-message>
        <inbo-message status="error" heading="Niet opgeslagen">Het bezoek kon niet worden opgeslagen. Probeer het later opnieuw.</inbo-message>
      </div>
    `,
  }),
};

export const WithActions: Story = {
  render: () => ({
    template: `
      <inbo-message status="warning" heading="Niet verstuurde bezoeken" [closable]="true">
        Je hebt 3 bezoeken die nog niet verstuurd zijn.
        <div inboMessageActions>
          <button mat-flat-button color="primary">Nu versturen</button>
          <button mat-button>Later</button>
        </div>
      </inbo-message>
    `,
  }),
};
