import { expect, type Locator, type Page } from '@playwright/test';
import type { Gender, MandatoryField, Student } from '../test-data/practice-form';
import { BasePage } from './BasePage';
import { ConfirmationModal } from './components/ConfirmationModal';
import { HobbiesGroup } from './components/HobbiesGroup';
import { expectControlInError } from './components/ValidationIndicator';

/** Student Registration Form at /automation-practice-form. */
export class PracticeFormPage extends BasePage {
  protected readonly path = '/automation-practice-form';

  readonly form: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly mobile: Locator;
  readonly genderGroup: Locator;
  readonly submitButton: Locator;
  readonly hobbies: HobbiesGroup;
  readonly modal: ConfirmationModal;

  constructor(page: Page) {
    super(page);
    this.form = page.locator('#userForm');
    this.firstName = page.getByPlaceholder('First Name', { exact: true });
    this.lastName = page.getByPlaceholder('Last Name', { exact: true });
    this.mobile = page.getByPlaceholder('Mobile Number', { exact: true });
    this.genderGroup = page.locator('#genterWrapper');
    this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });
    this.hobbies = new HobbiesGroup(page);
    this.modal = new ConfirmationModal(page);
  }

  genderRadio(gender: Gender): Locator {
    return this.genderGroup.getByRole('radio', { name: gender, exact: true });
  }

  async selectGender(gender: Gender): Promise<void> {
    await this.genderGroup.getByText(gender, { exact: true }).click();
    await expect(this.genderRadio(gender), `Gender ${gender} is selected`).toBeChecked();
  }

  /** Fills the mandatory text fields and Gender from `student`, leaving out the fields in `skip`. */
  async fillMandatory(student: Student, skip: MandatoryField[] = []): Promise<void> {
    if (!skip.includes('First Name')) await this.firstName.fill(student.firstName);
    if (!skip.includes('Last Name')) await this.lastName.fill(student.lastName);
    if (!skip.includes('Mobile')) await this.mobile.fill(student.mobile);
    if (!skip.includes('Gender')) await this.selectGender(student.gender);
  }

  async submit(): Promise<void> {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  /** Submit was attempted and blocked by validation: the form is marked validated and no popup opens. */
  async expectSubmitBlocked(): Promise<void> {
    await expect(this.form, 'form shows its validation state after Submit').toHaveClass(/\bwas-validated\b/);
    await this.modal.expectNotOpen();
  }

  async expectFieldInError(field: MandatoryField): Promise<void> {
    if (field === 'Gender') {
      for (const gender of ['Male', 'Female', 'Other'] as const) {
        await expectControlInError(this.genderRadio(gender), `Gender option ${gender}`);
      }
      return;
    }
    const control = { 'First Name': this.firstName, 'Last Name': this.lastName, Mobile: this.mobile }[field];
    await expectControlInError(control, field);
  }

  async expectFormShown(): Promise<void> {
    await expect(this.form, 'the form is shown').toBeVisible();
    await expect(this.submitButton, 'Submit is shown').toBeVisible();
  }
}
