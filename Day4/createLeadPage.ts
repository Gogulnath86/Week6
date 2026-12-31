import { LoginPage } from "./loginPage";

export class CreateLeadPage extends LoginPage{

    async fillcredentials(companyname: string, fname: string, sname: string) {

        console.log("Fill username and password", companyname + " " + fname + " " + sname); 

        await this.enter('//input[@id="createLeadForm_companyName"]', companyname) // calling the method present inside the wrapper class
        await this.enter('//input[@id="createLeadForm_firstName"]', fname) // calling the method present inside the wrapper class
        await this.enter('//input[@id="createLeadForm_lastName"]', sname) // calling the method present inside the wrapper class    
       

}
    async clickCreateLeadButton() {

        console.log("Click the create lead button");
        await this.clicker('//input[@name="submitButton"]');       
}
}
