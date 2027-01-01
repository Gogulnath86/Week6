import test from "@playwright/test";
import { salesforceWrapper } from "../utilitty/salesforcewrapper";

test.use({
        storageState:"utils/sflogin.json"
    })

export class LoginPage extends salesforceWrapper{

    async login(url: string) {


    await this.launchUrl(url);
    
}
}
