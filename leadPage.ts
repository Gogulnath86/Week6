import { HomePage } from "./homePage";


export class LeadPage extends HomePage{

async clickCreateLead(){ // action performed to click create lead button in leads page

await this.page.locator('//a[(text()="Create Lead")]').click()

await this.page.waitForTimeout(5000) // demo purpose

}


}