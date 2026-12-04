import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatToolbar } from '@angular/material/toolbar';
import {
  containsTree,
  IsActiveMatchOptions,
  NavigationEnd,
  Router,
  RouterLink,
  UrlTree,
} from '@angular/router';
import { NgStringPipesModule } from 'ngx-pipes';
import { filter, map } from 'rxjs';
import { InboMenuGroup, InboMenuItem, InboMenuLink } from './menu-item.model';

const matchOptions = (paths: 'exact' | 'subset'): IsActiveMatchOptions => ({
  paths,
  queryParams: 'ignored',
  matrixParams: 'ignored',
  fragment: 'ignored',
});

let nextId = 0;

/**
 * The INBO application menu bar: a full-width bar in the primary colour with
 * the app's navigation, an optional `[inboMenuBarActions]` slot and the user
 * menu. Below 1024px the links and the user menu collapse into a toggle that
 * opens a panel.
 *
 * The link that best matches the current URL is marked as active: the longest
 * matching path wins, and a root link (`['']`) only matches the root itself.
 */
@Component({
  selector: 'inbo-menu-bar',
  templateUrl: 'inbo-menu-bar.component.html',
  styleUrls: ['inbo-menu-bar.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatToolbar,
    MatIcon,
    RouterLink,
    MatMenuTrigger,
    MatButton,
    MatIconButton,
    MatMenu,
    MatMenuItem,
    NgStringPipesModule,
    NgTemplateOutlet,
  ],
  host: {
    '(document:keydown.escape)': 'closeMobileMenu()',
  },
})
export class InboMenuBarComponent {
  private readonly router = inject(Router);

  readonly menuItems = input<Array<InboMenuItem>>([]);
  /** Name of the signed-in user. When empty, the bar shows a login button. */
  readonly loggedInUserName = input<string | null | undefined>(null);
  /** Extra links in the user menu, shown above "Afmelden". */
  readonly userMenuItems = input<Array<InboMenuLink>>([]);
  readonly ariaLabel = input('Hoofdmenu');

  readonly loginButtonClick = output<void>();
  readonly logoutButtonClick = output<void>();

  protected readonly panelId = `inbo-menu-bar-panel-${nextId++}`;
  protected readonly mobileMenuOpen = signal(false);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.router.url)
    ),
    { initialValue: this.router.url }
  );

  private readonly activeLink = computed(() => {
    const current = this.router.parseUrl(this.currentUrl());
    let best: InboMenuLink | null = null;
    let bestLength = -1;
    for (const link of this.internalLinks()) {
      const tree = this.urlTree(link);
      const length = tree.root.children['primary']?.segments.length ?? 0;
      const paths = length === 0 ? 'exact' : 'subset';
      if (
        length > bestLength &&
        containsTree(current, tree, matchOptions(paths))
      ) {
        best = link;
        bestLength = length;
      }
    }
    return best;
  });

  private readonly internalLinks = computed(() =>
    [
      ...this.menuItems().flatMap(item =>
        this.isGroup(item) ? item.submenuItems : [item]
      ),
      ...this.userMenuItems(),
    ].filter(link => !link.externalLink)
  );

  protected isGroup(item: InboMenuItem): item is InboMenuGroup {
    return 'submenuItems' in item;
  }

  protected isActive(item: InboMenuItem): boolean {
    const active = this.activeLink();
    if (!active) {
      return false;
    }
    return this.isGroup(item)
      ? item.submenuItems.includes(active)
      : item === active;
  }

  protected href(link: InboMenuLink): string {
    return typeof link.url === 'string' ? link.url : link.url.join('/');
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update(open => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  private urlTree(link: InboMenuLink): UrlTree {
    return typeof link.url === 'string'
      ? this.router.parseUrl(link.url)
      : this.router.createUrlTree(link.url);
  }
}
