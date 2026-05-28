import { test } from "../fixtures/pageFixtures";
import { loginUsers } from "../fixtures/loginUsers";
import { loginErrors } from "../fixtures/errorMessages";

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.describe("@Login - correct / wrong credentials", () => {
/* Why: Successful login is the core functionality of the page. If a valid user cannot log in,
 no other part of the application is accessible — making this the most critical test case. */
test('Login - correct credentials', { tag: "@smoke" }, async ({ loginPage }) => {
  await test.step("fill credentials", async () => {
    await loginPage.fillCredentials(loginUsers.valid.username, loginUsers.valid.password);
  });
  await test.step("click on login button", async () => {
    await loginPage.clickOnLoginButton();
  });
  await test.step("verify redirect to inventory page", async () => {
    await loginPage.waitForUrl('/inventory.html');
  });
});
/* Why: Proper error handling for invalid credentials is essential for security and user experience.
The application must reject unauthorized access and clearly communicate the reason to the user. */
test("Login - wrong credentials",{tag: "@smoke"}, async ({ loginPage }) => {
  await test.step("fill wrong password and click login", async () => {
    await loginPage.fillCredentials(loginUsers.wrongPassword.username, loginUsers.wrongPassword.password);
    await loginPage.clickOnLoginButton();
  });
  await test.step("verify error message and close it", async () => {
    await loginPage.waitForErrorMessage(loginErrors.invalidCredentials, "visible");
    await loginPage.clickOnCloseErrorMsg();
  });
  await test.step("fill wrong username and click login", async () => {
    await loginPage.fillCredentials(loginUsers.wrongUser.username, loginUsers.wrongUser.password);
    await loginPage.clickOnLoginButton();
  });
  await test.step("verify error message", async () => {
    await loginPage.waitForErrorMessage(loginErrors.invalidCredentials, "visible");
  });
});
/* Why: Applications must handle locked accounts gracefully. Users should receive a clear message
explaining why access is denied, rather than a generic error that gives no actionable feedback. */
test('Login - locked out user', { tag: "@regression" }, async ({ loginPage }) => {
  await test.step("fill credentials and click login", async () => {
    await loginPage.fillCredentials(loginUsers.lockedOut.username, loginUsers.lockedOut.password);
    await loginPage.clickOnLoginButton();
  });
  await test.step('verify locked out error message', async () => {
    await loginPage.waitForErrorMessage(loginErrors.lockedOut, "visible");
  });
  });
  /* Why: A slower-responding user account must still complete login successfully.
  This test guards against flaky timeouts caused by backend performance variance. */
  test('Login - performance glitch user', { tag: "@regression" }, async ({ loginPage }) => {
    await test.step('fill credentials and click login', async () => {
      await loginPage.fillCredentials(loginUsers.performanceGlitch.username, loginUsers.performanceGlitch.password);
      await loginPage.clickOnLoginButton();
    });
    await test.step('verify redirect to inventory page', async () => {
      await loginPage.waitForUrl('/inventory.html');
    });
  });

  /* Why: The login form must handle malicious input safely. SQL injection attempts should
  be rejected with a standard error — not cause a crash or unintended access. */
  test('Login - SQL injection attempt', { tag: "@regression" }, async ({ loginPage }) => {
    await test.step('fill SQL injection payload and click login', async () => {
      await loginPage.fillCredentials(loginUsers.sqlInjection.username, loginUsers.sqlInjection.password);
      await loginPage.clickOnLoginButton();
    });
    await test.step('verify standard error message is shown', async () => {
      await loginPage.waitForErrorMessage(loginErrors.invalidCredentials, "visible");
    });
  });

  /* Why: Form validation must prevent submission of incomplete credentials. Empty fields should
  trigger clear, field-specific error messages to guide the user in correcting their input. */
  test('Login - empty credentials', { tag: "@regression" }, async ({ loginPage }) => {
    await test.step('fill empty username and click login', async () => {
      await loginPage.fillCredentials(loginUsers.emptyUsername.username, loginUsers.emptyUsername.password);
      await loginPage.clickOnLoginButton();
    });
    await test.step('verify username required error message', async () => {
      await loginPage.waitForErrorMessage(loginErrors.usernameRequired, "visible");
    });
    await test.step('fill empty password and click login', async () => {
      await loginPage.fillCredentials(loginUsers.emptyPassword.username, loginUsers.emptyPassword.password);
      await loginPage.clickOnLoginButton();
    });
    await test.step('verify password required error message', async () => {
      await loginPage.waitForErrorMessage(loginErrors.passwordRequired, "visible");
    });
  });
});
