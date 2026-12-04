export interface SimpleMessageDialogData {
  title: string;
  message: string;
  continueButtonText?: string;
  cancelButtonText?: string;
  hideCancelButtonText?: boolean;
  hideCloseIconButton?: boolean;
  /** Shows the continue button in red, for actions such as deleting. */
  destructive?: boolean;
}
