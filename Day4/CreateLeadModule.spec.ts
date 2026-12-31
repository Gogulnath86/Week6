
import { test } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { WelcomePage } from "../pages/welcomePage";
import { HomePage } from "../pages/homePage";
import { LeadPage } from "../pages/leadPage";
import { CreateLeadPage } from "../pages/createLeadPage";
import { ViewLeadPage } from "../pages/viewLeadPage";
import dotenv from 'dotenv';
import credentials from '../json/dataParam.json'
import { faker } from '@faker-js/faker';


dotenv.config({path:"env/qa.env"});

test("Create Lead Functionality", async ({ page }) => {

    const objlop2 = new LoginPage(page)// This is the way to create an object for the class , now using the created object we can invoke the methods present inside the class using fot notation

    await objlop2.loadurl(process.env.baseurl as string);
    await objlop2.fillCredentials(credentials.username, credentials.password)
    await objlop2.clickLogin()


    const wp = new WelcomePage(page)
    await wp.clickCRM()


    const hp = new HomePage(page)
    await hp.clickLeads()

    const lp = new LeadPage(page)
    await lp.clickCreateLead()

    const clp = new CreateLeadPage(page)
    await clp.fillcredentials(faker.company.name(), faker.person.firstName(), faker.person.lastName())
    await clp.clickCreateLeadButton()   

    const vlp = new ViewLeadPage(page)
    await vlp.verifyLeadCreation()
})
