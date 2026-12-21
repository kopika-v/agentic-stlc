import { expect, type Locator, type Page } from '@playwright/test';

/** The "Thanks for submitting the form" popup shown after a valid Submit. */
export class ConfirmationModal {
  readonly dialog: Locator;
  readonly title: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.dialog = page.getByRole('dialog');
    this.title = this.dialog.getByText('Thanks for submitting the form', { exact: true });
    this.closeButton = this.dialog.getByRole('button', { name: 'Close', exact: true });
  }

  /** The Values cell of the row whose Label cell is `label`. */
  value(label: string): Locator {
    return this.dialog
      .getByRole('row')
      .filter({ has: this.dialog.page().getByRole('cell', { name: label, exact: true }) })
      .getByRole('cell')
      .last();
  }

  async expectOpen(): Promise<void> {
    await expect(this.dialog, 'confirmation popup is shown').toBeVisible();
    await expect(this.title, 'popup title is shown').toBeVisible();
  }

  async expectNotOpen(): Promise<void> {
    await expect(this.dialog, 'no confirmation popup is shown').toBeHidden();
  }

  /** Exact text, no whitespace normalisation (spacing and the ", " separator are what the cases verify). */
  async expectValue(label: string, expected: string): Promise<void> {
    await expect
      .poll(() => this.value(label).textContent(), { message: `popup ${label} row shows exactly "${expected}"` })
      .toBe(expected);
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
