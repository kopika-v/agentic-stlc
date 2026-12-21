import { expect, type Locator, type Page } from '@playwright/test';
import type { Hobby } from '../../test-data/practice-form';
import { ERROR_BORDER_COLOR, expectControlInError, expectControlNotInError } from './ValidationIndicator';

/**
 * The Hobbies checkbox group. The inputs are custom-styled, so interaction goes through the
 * label and state is asserted on the input.
 */
export class HobbiesGroup {
  readonly root: Locator;
  readonly optionLabels: Locator;
  readonly checkboxes: Locator;

  constructor(page: Page) {
    this.root = page.locator('#hobbiesWrapper');
    this.optionLabels = this.root.locator('label.form-check-label');
    this.checkboxes = this.root.getByRole('checkbox');
  }

  checkbox(hobby: Hobby): Locator {
    return this.root.getByRole('checkbox', { name: hobby, exact: true });
  }

  private label(hobby: Hobby): Locator {
    return this.root.getByText(hobby, { exact: true });
  }

  async scrollIntoView(): Promise<void> {
    await this.root.scrollIntoViewIfNeeded();
  }

  async check(hobby: Hobby): Promise<void> {
    await this.label(hobby).click();
    await expect(this.checkbox(hobby), `${hobby} is checked`).toBeChecked();
  }

  async uncheck(hobby: Hobby): Promise<void> {
    await this.label(hobby).click();
    await expect(this.checkbox(hobby), `${hobby} is unchecked`).not.toBeChecked();
  }

  async expectOptions(hobbies: Hobby[]): Promise<void> {
    await expect(this.optionLabels, `Hobbies shows ${hobbies.join(', ')} in this order`).toHaveText(hobbies);
    await expect(this.checkboxes, `Hobbies has ${hobbies.length} checkboxes`).toHaveCount(hobbies.length);
  }

  /** "Red border around the Hobbies group": every hobby checkbox shows the form's error indication. */
  async expectInError(): Promise<void> {
    const boxes = await this.checkboxes.all();
    expect(boxes.length, 'Hobbies group has checkboxes').toBeGreaterThan(0);
    for (const [i, box] of boxes.entries()) {
      await expectControlInError(box, `Hobbies checkbox ${i + 1}`);
    }
  }

  /**
   * No red border around the Hobbies group, whichever way the deployed change draws it: on the checkboxes,
   * on the option labels or on the group wrapper.
   * TODO(HMMJR-1110): re-read the deployed indicator and align expectInError() with it.
   */
  async expectNotInError(): Promise<void> {
    const boxes = await this.checkboxes.all();
    expect(boxes.length, 'Hobbies group has checkboxes').toBeGreaterThan(0);
    for (const [i, box] of boxes.entries()) {
      await expectControlNotInError(box, `Hobbies checkbox ${i + 1}`);
    }
    for (const [i, label] of (await this.optionLabels.all()).entries()) {
      await expect(label, `Hobbies label ${i + 1} is not drawn in the error colour`).not.toHaveCSS(
        'color',
        ERROR_BORDER_COLOR,
      );
    }
    await expect(this.root, 'the Hobbies group has no red border').not.toHaveCSS('border-color', ERROR_BORDER_COLOR);
  }
}
