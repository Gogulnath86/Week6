import {LoginPage} from "../pages/loginPage";

export class ViewLeadPage extends LoginPage{

async verifyLeadCreation(){ 

    await this.page.locator("//div[@id='sectionHeaderTitle_leads']").waitFor({state:"visible"})
    console.log("Lead is created successfully")

}}