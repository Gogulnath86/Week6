import { expect, Page, type Locator } from '@playwright/test';

type Role = Parameters<Page['getByRole']>[0];

export abstract class salesforceWrapper{
    page:Page // this is a global property // lfapge is holding the reference of page fixture
    
        constructor(pg:Page){ // pg is a local variable => page fixture
            this.page = pg //page is a global variable
        }

        async PassLocatorAndValue(locator:string, value:string){
          await this.page.locator(locator).pressSequentially(value);
        }

        async launchUrl(url:string){
            await this.page.goto(url);
        }

        async clickonLoginButton(locator:string){
            await this.page.locator(locator).click();

        }

        async getTitle(title:string){
            return this.page.getByTitle(title).click();
        }

        async getLabel(label:string){
            return this.page.getByLabel(label).click();
        }

        async getRoleValidation(role: Role,options?: Parameters<Page['getByRole']>[1],delayMs = 1000): Promise<Locator> {
        const locator = this.page.getByRole(role, options);
         await locator.waitFor({ state: 'visible' });
            if (delayMs > 0) {
        await this.page.waitForTimeout(delayMs);
        }
        return locator;
        }

         async getRole(role: Role, options?: Parameters<Page["getByRole"]>[1],delayMs = 1000): Promise<Locator> {
            const locator = this.page.getByRole(role, options);
            if (delayMs > 0) {
            await this.page.waitForTimeout(delayMs);
            }
            await locator.pressSequentially("sales");
            return locator;
        }

        async locatorclick(role: Role,options?: Parameters<Page['getByRole']>[1]): Promise<void> {
            await this.page.getByRole(role, options).click();
        }


        }

