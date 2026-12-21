import { test } from '@fixtures/base';
import { c2HobbiesWithOtherErrors, validStudent } from '@test-data/practice-form';

/** Combination set C2: Hobbies error together with other missing mandatory fields (one test per row). */
test.describe('Practice form · Hobbies error with other missing fields (C2)', () => {
  for (const row of c2HobbiesWithOtherErrors) {
    test(
      `${row.title} (C2 row ${row.c2Row})`,
      { tag: [`@${row.tcId}`, '@regression', '@new'] },
      async ({ practiceForm }) => {
        await test.step('1. Open the practice form', async () => {
          await practiceForm.open();
        });
        await test.step(`2. Fill every mandatory field except: ${row.missing.join(', ')}`, async () => {
          await practiceForm.fillMandatory(validStudent, row.missing);
        });
        await test.step('3. Leave all Hobbies unchecked', async () => {
          // Nothing to do: the form opens with no hobby checked.
        });
        await test.step('4. Click Submit once', async () => {
          await practiceForm.submit();
        });
        await test.step('Expected: no popup appears', async () => {
          await practiceForm.expectSubmitBlocked();
        });
        await test.step('Expected: red border around the Hobbies group', async () => {
          await practiceForm.hobbies.expectInError();
        });
        await test.step(`Expected: ${row.missing.join(', ')} show their existing error indication`, async () => {
          for (const field of row.missing) {
            await practiceForm.expectFieldInError(field);
          }
        });
      },
    );
  }
});
