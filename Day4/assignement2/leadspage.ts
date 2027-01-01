import {salesforceWrapper} from "../utilitty/salesforcewrapper";
//import { expect } from "@playwright/test";

export class LeadsPage extends salesforceWrapper{

async createLead(){ 

 await this.locatorclick('link',{name:'Leads'});
    await this.locatorclick('button',{name:'New'});
    await this.page.waitForTimeout(2000);
    
}
}
