import { salesforceWrapper } from "../utilitty/salesforcewrapper";
import { expect } from "@playwright/test";
export class LeadDetailsPage extends salesforceWrapper{

    public async verifyLeadDetailsPage() {
        console.log("Verifying the lead details page");
   //     await this.verifyElementVisible('//div[@id="sectionHeaderTitle_leads"]')

   let titletext = await  this.page.locator('//lightning-formatted-name[@slot="primaryField"]').innerText();
       expect(titletext).toBe('Mr. sales');
    }
}
