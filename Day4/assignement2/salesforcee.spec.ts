import {test, expect} from "@playwright/test";
import { LoginPage } from "../pagess/loginpage";
import { SalesHomepage } from "../pagess/saleshomepage";
import { LeadsPage } from "../pagess/leadspage";
import dotenv from "dotenv";
import { newleadpage } from "../pagess/newleadpage";
import { LeadDetailsPage } from "../pagess/leaddetailspage";
dotenv.config({ path: "./tests/Week6/Day4/assignment2/env/test.env" });

test("Salesforce Login", async ({ page }) => {
    
    let lp = new LoginPage(page);
    await lp.login(process.env.url!);

    let sh = new SalesHomepage(page);
    await sh.OpenSalesAnNavigateToLeadsPage();

    let lpp = new LeadsPage(page);
    await lpp.createLead();

    let nlp = new newleadpage(page);
    await nlp.createLeadfillDetails();

    let ldp = new LeadDetailsPage(page);
    await ldp.verifyLeadDetailsPage();
});
