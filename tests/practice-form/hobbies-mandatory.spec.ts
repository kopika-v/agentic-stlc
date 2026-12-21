import { test } from '@fixtures/base';
import { validStudent } from '@test-data/practice-form';

test.describe('Practice form · Hobbies mandatory validation', () => {
  test(
    'submit is blocked with a red border around Hobbies when no hobby is selected',
    { tag: ['@TC-002', '@regression', '@new'] },
    async ({ practiceForm }) => {
      await test.step('1. Open the practice form', async () => {
        await practiceForm.open();
      });
      await test.step('2. Enter the valid First Name, Last Name and Mobile', async () => {
        await practiceForm.fillMandatory(validStudent, ['Gender']);
      });
      await test.step('3. Select Gender Male', async () => {
        await practiceForm.selectGender(validStudent.gender);
      });
      await test.step('4. Leave all Hobbies unchecked', async () => {
        // Nothing to do: the form opens with no hobby checked.
      });
      await test.step('5. Click Submit', async () => {
        await practiceForm.submit();
      });
      await test.step('Expected: no popup, red border around the Hobbies group', async () => {
        await practiceForm.expectSubmitBlocked();
        await practiceForm.hobbies.expectInError();
      });
    },
  );

  test(
    'Hobbies error clears when a hobby is checked and submit then succeeds',
    { tag: ['@TC-003', '@regression', '@new'] },
    async ({ practiceForm }) => {
      await test.step('1. Open the practice form', async () => {
        await practiceForm.open();
      });
      await test.step('2. Enter the valid values and click Submit with no hobby selected', async () => {
        await practiceForm.fillMandatory(validStudent);
        await practiceForm.submit();
        await practiceForm.expectSubmitBlocked();
        await practiceForm.hobbies.expectInError();
      });
      await test.step('3. Check Painting', async () => {
        await practiceForm.hobbies.check('Painting');
      });
      await test.step('Expected: the red border around Hobbies disappears as soon as Painting is checked', async () => {
        await practiceForm.hobbies.expectNotInError();
      });
      await test.step('4. Click Submit', async () => {
        await practiceForm.submit();
      });
      await test.step('Expected: the confirmation popup appears', async () => {
        await practiceForm.modal.expectOpen();
      });
    },
  );

  test(
    'Hobbies error returns on submit after all checked hobbies are unchecked again',
    { tag: ['@TC-004', '@regression', '@new'] },
    async ({ practiceForm }) => {
      await test.step('1. Open the practice form', async () => {
        await practiceForm.open();
      });
      await test.step('2. Enter the valid values', async () => {
        await practiceForm.fillMandatory(validStudent);
      });
      await test.step('3. Check Sports', async () => {
        await practiceForm.hobbies.check('Sports');
      });
      await test.step('4. Uncheck Sports', async () => {
        await practiceForm.hobbies.uncheck('Sports');
      });
      await test.step('5. Click Submit', async () => {
        await practiceForm.submit();
      });
      await test.step('Expected: no popup, red border around the Hobbies group', async () => {
        await practiceForm.expectSubmitBlocked();
        await practiceForm.hobbies.expectInError();
      });
    },
  );
});
