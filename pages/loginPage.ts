import { Page, Locator } from '@playwright/test';
import { LocatorState } from '../fixtures/types';
export class LoginPage {
   page: Page;
   readonly inputUserName: Locator;
   readonly inputPassword: Locator;
   readonly btnLogin: Locator;
   readonly btnCloseErrorMsg: Locator;
   readonly errorMessage: Locator;
   


  constructor(page: Page) {
    this.page = page;

    this.inputUserName = this.page.getByTestId('username');
    this.inputPassword = this.page.getByTestId('password');
    this.btnLogin = this.page.getByTestId('login-button');
    this.btnCloseErrorMsg = this.page.getByTestId('error-button');
    this.errorMessage = this.page.getByTestId('error');
  }

//click
  async clickOnLoginButton(): Promise<void> {
    await this.btnLogin.click();
  }
  async clickOnCloseErrorMsg(): Promise<void> {
    await this.btnCloseErrorMsg.click();
  }
//fill
  async fillCredentials(name: string, password: string): Promise<void> {
    await this.inputUserName.fill(name);
    await this.inputPassword.fill(password);
  }
//other
  async waitForErrorMessage(text: string, state: LocatorState): Promise<void> {
    await this.errorMessage.filter({ hasText: text }).waitFor({ state });
  }
  async waitForUrl(url: string): Promise <void> {
    await this.page.waitForURL(url);    
  }
}