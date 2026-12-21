import { test as base, expect } from '@playwright/test';
import { PracticeFormPage } from '../pages';

/**
 * Ad and tracker hosts seen on demoqa. Their iframes and banners can cover form controls,
 * so they are aborted for every test instead of using `force: true`.
 */
const BLOCKED_HOSTS =
  /(^|\.)(googlesyndication\.com|doubleclick\.net|googletagservices\.com|googletagmanager\.com|google-analytics\.com|adtrafficquality\.google|adservice\.google\.com|amazon-adsystem\.com|pubmatic\.com|criteo\.com)$/;

type Fixtures = {
  practiceForm: PracticeFormPage;
};

export const test = base.extend<Fixtures>({
  context: async ({ context }, use) => {
    await context.route(
      (url) => BLOCKED_HOSTS.test(url.hostname),
      (route) => route.abort(),
    );
    await use(context);
  },

  practiceForm: async ({ page }, use) => {
    await use(new PracticeFormPage(page));
  },
});

export { expect };
