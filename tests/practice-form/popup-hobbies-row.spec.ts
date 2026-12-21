import { expect, test } from '@fixtures/base';
import { c1PopupHobbiesRows, validStudent } from '@test-data/practice-form';

/** Combination set C1: hobby selections and the popup Hobbies row (one test per row). */
test.describe('Practice form · Popup Hobbies row (C1)', () => {
  for (const row of c1PopupHobbiesRows) {
    test(
      `${row.title} (C1 row ${row.c1Row})`,
      { tag: [`@${row.tcId}`, '@regression', row.orderTag] },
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
        for (const [i, hobby] of row.checkOrder.entries()) {
          await test.step(`${4 + i}. Check ${hobby}`, async () => {
            await practiceForm.hobbies.check(hobby);
          });
        }
        await test.step('Expected: every selected hobby stays checked before Submit', async () => {
          for (const hobby of row.checkOrder) {
            await expect(practiceForm.hobbies.checkbox(hobby), `${hobby} is still checked`).toBeChecked();
          }
        });
        await test.step(`${4 + row.checkOrder.length}. Click Submit`, async () => {
          await practiceForm.submit();
        });
        await test.step(`Expected: popup appears and its Hobbies row shows "${row.expectedRow}"`, async () => {
          await practiceForm.modal.expectOpen();
          await practiceForm.modal.expectValue('Hobbies', row.expectedRow);
        });
      },
    );
  }
});
