
import { test } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { WelcomePage } from "../pages/welcomePage";
import { HomePage } from "../pages/homePage";
import { LeadPage } from "../pages/leadPage";
import { CreateLeadPage } from "../pages/createLeadPage";
import { ViewLeadPage } from "../pages/viewLeadPage";

test("Create Lead Functionality", async ({ page }) => {

    const objlop2 = new LoginPage(page)// This is the way to create an object for the class , now using the created object we can invoke the methods present inside the class using fot notation

    await objlop2.loadurl("https://leaftaps.com/opentaps/control/main")
    await objlop2.fillCredentials("demosalesmanager", "crmsfa")
    await objlop2.clickLogin()


    const wp = new WelcomePage(page)
    await wp.clickCRM()


    const hp = new HomePage(page)
    await hp.clickLeads()

    const lp = new LeadPage(page)
    await lp.clickCreateLead()

    const clp = new CreateLeadPage(page)
    await clp.fillcredentials("TestLeaf", "Test", "Leaf")
    await clp.clickCreateLeadButton()   

    const vlp = new ViewLeadPage(page)
    await vlp.verifyLeadCreation()
})