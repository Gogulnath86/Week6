import { salesforceWrapper } from "../utilitty/salesforcewrapper";
export class newleadpage extends salesforceWrapper{

async createLeadfillDetails(){ 

    await this.locatorclick('combobox',{name:'Salutation'});
    await this.locatorclick('option',{name:'Mr.'});
    await this.getRole('textbox',{name:'Last Name'});
    await this.getRole('textbox',{name:'Company'});
    await this.locatorclick('combobox',{name:'Lead Status'});
    await this.locatorclick('option',{name:'Open - Not Contacted'});
    await this.locatorclick('button',{name:'Save',exact:true});
}
}
