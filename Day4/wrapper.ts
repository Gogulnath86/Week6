import { Page } from "@playwright/test";

export abstract class Wrapper{

    page:Page // this is a global property // lfapge is holding the reference of page fixture
    
        constructor(pg:Page){ // pg is a local variable => page fixture
            this.page = pg //page is a global variable
        }
        
        async enter(locator:string, value:string){
          await this.page.locator(locator).pressSequentially(value);
        }
        
        async clicker(locator:string){
        await this.page.locator(locator).click();   
        }
}
