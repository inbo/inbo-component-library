import {
  ChangeDetectionStrategy,
  Component,
  inject,
  provideAppInitializer,
} from '@angular/core';
import { provideRouter, Router, withHashLocation } from '@angular/router';
import {
  applicationConfig,
  type Meta,
  moduleMetadata,
  type StoryObj,
} from '@storybook/angular-vite';
import { InboHeaderComponent } from '../header/inbo-header.component';
import { InboMenuBarComponent } from './inbo-menu-bar.component';
import { InboMenuItem } from './menu-item.model';

const menuItems: Array<InboMenuItem> = [
  { name: 'Home', url: [''] },
  { name: 'Invoeren', url: ['waarnemingen', 'invoer'] },
  { name: 'Taxa', url: ['taxa'] },
  { name: 'Kenmerken', url: ['kenmerken'] },
  {
    name: 'Verspreiding',
    submenuItems: [
      { name: 'Taxa per hok', url: ['verspreiding', 'taxa-per-hok'] },
      { name: 'Verspreidingskaart', url: ['verspreiding'] },
    ],
  },
  {
    name: 'Handleiding',
    url: 'https://www.vlaanderen.be/inbo/',
    externalLink: true,
  },
];

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class EmptyPageComponent {}

function startAt(url: string) {
  return applicationConfig({
    providers: [
      provideRouter(
        [{ path: '**', component: EmptyPageComponent }],
        withHashLocation()
      ),
      provideAppInitializer(() => {
        void inject(Router).navigateByUrl(url);
      }),
    ],
  });
}

const meta: Meta<InboMenuBarComponent> = {
  title: 'Components/Menu Bar',
  component: InboMenuBarComponent,
  decorators: [moduleMetadata({ imports: [InboHeaderComponent] })],
  parameters: { layout: 'fullscreen' },
  args: {
    menuItems,
    loggedInUserName: 'jan peeters',
    userMenuItems: [{ name: 'Profiel', url: ['profiel'] }],
  },
  render: args => ({
    props: args,
    template: `
      <inbo-header [titles]="['Vlaanderen', 'Instituut Natuur- en Bosonderzoek', 'Flora']" />
      <inbo-menu-bar
        [menuItems]="menuItems"
        [loggedInUserName]="loggedInUserName"
        [userMenuItems]="userMenuItems"
        (loginButtonClick)="loginButtonClick($event)"
        (logoutButtonClick)="logoutButtonClick($event)" />
    `,
  }),
};

export default meta;
type Story = StoryObj<InboMenuBarComponent>;

/** The link that best matches the current page gets a white bar underneath. */
export const Default: Story = {
  decorators: [startAt('/taxa')],
};

export const SignedOut: Story = {
  decorators: [startAt('/taxa')],
  args: { loggedInUserName: null },
};

/** A group is active when one of its pages is open. */
export const ActiveGroup: Story = {
  decorators: [startAt('/verspreiding/taxa-per-hok')],
};

/**
 * Project app-specific controls with `inboMenuBarActions`, for example a
 * search field. They stay visible next to the menu toggle on small screens.
 */
export const WithActions: Story = {
  decorators: [startAt('/taxa')],
  render: args => ({
    props: args,
    styles: [
      `.search { border: 0; border-radius: 4px; padding: 8px 12px; width: 200px; font: inherit; }`,
    ],
    template: `
      <inbo-menu-bar
        [menuItems]="menuItems"
        [loggedInUserName]="loggedInUserName"
        [userMenuItems]="userMenuItems">
        <input inboMenuBarActions class="search" type="search" placeholder="Zoek project" aria-label="Zoek project" />
      </inbo-menu-bar>
    `,
  }),
};

/** Below 1024px the links and the user menu move into a panel. */
export const Mobile: Story = {
  decorators: [startAt('/taxa')],
  globals: { viewport: { value: 'mobile2', isRotated: false } },
};

/** Set `--inbo-menu-bar-max-width` to match the app's content width. */
export const WideContent: Story = {
  decorators: [startAt('/taxa')],
  render: args => ({
    props: args,
    template: `
      <inbo-menu-bar
        style="--inbo-menu-bar-max-width: 1280px"
        [menuItems]="menuItems"
        [loggedInUserName]="loggedInUserName"
        [userMenuItems]="userMenuItems" />
    `,
  }),
};
