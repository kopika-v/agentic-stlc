import { expect, type Locator } from '@playwright/test';

/**
 * The practice form's mandatory-field error indication, read from the live page:
 * after Submit the form gets the Bootstrap class `was-validated`, and each missing mandatory
 * control matches `:invalid` and is drawn with the danger border colour rgb(220, 53, 69).
 * Valid controls are drawn green, rgb(25, 135, 84).
 */
export const ERROR_BORDER_COLOR = 'rgb(220, 53, 69)';

function isInvalid(control: Locator): Promise<boolean> {
  return control.evaluate((el) => el.matches(':invalid'));
}

export async function expectControlInError(control: Locator, what: string): Promise<void> {
  await expect.poll(() => isInvalid(control), { message: `${what} matches :invalid` }).toBe(true);
  await expect(control, `${what} shows the red error border`).toHaveCSS('border-color', ERROR_BORDER_COLOR);
}

export async function expectControlNotInError(control: Locator, what: string): Promise<void> {
  await expect.poll(() => isInvalid(control), { message: `${what} does not match :invalid` }).toBe(false);
  await expect(control, `${what} does not show the red error border`).not.toHaveCSS(
    'border-color',
    ERROR_BORDER_COLOR,
  );
}
