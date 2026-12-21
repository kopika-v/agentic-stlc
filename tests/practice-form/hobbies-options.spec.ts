import { test } from '@fixtures/base';
import { expectedHobbyOptions } from '@test-data/practice-form';

test.describe('Practice form · Hobbies options', () => {
  test(
    'Hobbies shows Sports, Reading, Music and Painting and each can be checked and unchecked',
    { tag: ['@TC-001', '@smoke', '@new'] },
    async ({ practiceForm }) => {
      await test.step('1. Open the practice form', async () => {
        await practiceForm.open();
      });

      await test.step('2. Scroll to the Hobbies group', async () => {
        await practiceForm.hobbies.scrollIntoView();
        await practiceForm.hobbies.expectOptions(expectedHobbyOptions);
      });

      for (const [i, hobby] of expectedHobbyOptions.entries()) {
        await test.step(`${3 + i * 2}. Check ${hobby}`, async () => {
          await practiceForm.hobbies.check(hobby);
        });
        await test.step(`${4 + i * 2}. Uncheck ${hobby}`, async () => {
          await practiceForm.hobbies.uncheck(hobby);
        });
      }
    },
  );
});
