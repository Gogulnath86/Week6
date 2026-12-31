import { LoginPage } from "./loginPage";


export class WelcomePage extends LoginPage{

 async clickCRM(){

await this.clicker('//a[contains(text(),"CRM")]');

}


}
