export type InboStatus = 'info' | 'success' | 'warning' | 'error';

export const INBO_STATUS_ICONS: Readonly<Record<InboStatus, string>> = {
  info: 'info',
  success: 'check_circle',
  warning: 'warning',
  error: 'error',
};
