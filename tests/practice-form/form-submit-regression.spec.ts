import { test } from '@fixtures/base';
import { mandatoryFields, validStudent } from '@test-data/practice-form';

test.describe('Practice form · Form submit regression', () => {
  test(
    'a valid submit with a hobby opens the popup with the entered values and Close returns to the form',
    { tag: ['@TC-007', '@smoke', '@core'] },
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
      await test.step('4. Check Painting', async () => {
        await practiceForm.hobbies.check('Painting');
      });
      await test.step('5. Click Submit', async () => {
        await practiceForm.submit();
      });
      await test.step('Expected: popup shows the entered values and Hobbies "Painting"', async () => {
        await practiceForm.modal.expectOpen();
        await practiceForm.modal.expectValue('Student Name', `${validStudent.firstName} ${validStudent.lastName}`);
        await practiceForm.modal.expectValue('Gender', validStudent.gender);
        await practiceForm.modal.expectValue('Mobile', validStudent.mobile);
        await practiceForm.modal.expectValue('Hobbies', 'Painting');
      });
      await test.step('6. Click Close in the popup', async () => {
        await practiceForm.modal.close();
      });
      await test.step('Expected: the popup closes and the form is shown again', async () => {
        await practiceForm.modal.expectNotOpen();
        await practiceForm.expectFormShown();
      });
    },
  );

  test(
    'existing mandatory-field validation still blocks submit when a hobby is selected',
    { tag: ['@TC-008', '@regression', '@core'] },
    async ({ practiceForm }) => {
      await test.step('1. Open the practice form', async () => {
        await practiceForm.open();
      });
      await test.step('2. Check Sports', async () => {
        await practiceForm.hobbies.check('Sports');
      });
      await test.step('3. Leave First Name, Last Name, Gender and Mobile empty', async () => {
        // Nothing to do: the form opens with these fields empty.
      });
      await test.step('4. Click Submit', async () => {
        await practiceForm.submit();
      });
      await test.step('Expected: no popup appears', async () => {
        await practiceForm.expectSubmitBlocked();
      });
      await test.step('Expected: First Name, Last Name, Gender and Mobile show their red error border', async () => {
        for (const field of mandatoryFields) {
          await practiceForm.expectFieldInError(field);
        }
      });
      await test.step('Expected: no red border around the Hobbies group', async () => {
        await practiceForm.hobbies.expectNotInError();
      });
    },
  );
});
