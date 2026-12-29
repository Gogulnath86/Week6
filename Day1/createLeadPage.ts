import { LoginPage } from "./loginPage";

export class CreateLeadPage extends LoginPage{

    async fillcredentials(companyname: string, fname: string, sname: string) {

        console.log("Fill username and password", companyname + " " + fname + " " + sname); 

        await this.page.locator('//input[@id="createLeadForm_companyName"]').fill(companyname);
        await this.page.locator('//input[@id="createLeadForm_firstName"]').fill(fname);
        await this.page.locator('//input[@id="createLeadForm_lastName"]').fill(sname);  

}
    async clickCreateLeadButton() {

        console.log("Click the create lead button");
        await this.page.locator('//input[@name="submitButton"]').click();       
}
}