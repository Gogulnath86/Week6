import { Page } from "@playwright/test";

export class LoginPage {

    page:Page // this is a global property // lfapge is holding the reference of page fixture

    constructor(pg:Page){ // pg is a local variable => page fixture
        this.page = pg //page is a global variable
    }

    /* *************LoadURL*********************** */

   public async loadurl(url: string) { // method used to perform an action inside a class

        console.log("Loading the url " + url);

        await this.page.goto(url)

    }
    /* *************FillCredentials*********************** */

    public async fillCredentials(usr: string, pwd: string) {

        console.log("Fill username and password", usr + " " + pwd);

        await this.page.locator('//input[@name="USERNAME"]').fill(usr)
        await this.page.locator('(//input[@class="inputLogin"])[2]').fill(pwd)

    }
    /* ************CLick Login************************ */
    public async clickLogin() {

        console.log("Click the login button");
        await this.page.locator('//input[contains(@class,"decor")]').click()

    }
}

// const objlop2 = new LoginPageLeafTaps()// This is the way to create an object for the class , now using the created object we can invoke the methods present inside the class using fot notation

// objlop2.loadurl("https://leaftaps.com/opentaps/control/main")
// objlop2.fillCredentials("demosalesmanager","crmsfa")
// objlop2.clickLogin()