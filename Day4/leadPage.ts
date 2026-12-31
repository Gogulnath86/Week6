import { HomePage } from "./homePage";


export class LeadPage extends HomePage{

async clickCreateLead(){ // action performed to click create lead button in leads page

await this.clicker('//a[(text()="Create Lead")]');

await this.page.waitForTimeout(5000) // demo purpose

}


}
