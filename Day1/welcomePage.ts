import { LoginPage } from "./loginPage";


export class WelcomePage extends LoginPage{

 async clickCRM(){

await this.page.locator('//a[contains(text(),"CRM")]').click()

}


}