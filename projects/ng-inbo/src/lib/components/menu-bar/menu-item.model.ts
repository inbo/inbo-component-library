export interface InboMenuLink {
  name: string;
  /** Router commands or path, or an absolute URL when `externalLink` is true. */
  url: Array<string> | string;
  externalLink?: boolean;
}

export interface InboMenuGroup {
  name: string;
  submenuItems: Array<InboMenuLink>;
}

export type InboMenuItem = InboMenuLink | InboMenuGroup;
