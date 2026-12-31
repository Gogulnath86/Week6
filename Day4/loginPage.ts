import { Page } from "@playwright/test";
import { Wrapper } from "../utility/wrapper";

export class LoginPage extends Wrapper{

   // page:Page // this is a global property // lfapge is holding the reference of page fixture

   // constructor(pg:Page){ // pg is a local variable => page fixture
   //     this.page = pg //page is a global variable
   // }

    /* *************LoadURL*********************** */

   public async loadurl(url: string) { // method used to perform an action inside a class

        console.log("Loading the url " + url);

        await this.page.goto(url)

    }
    /* *************FillCredentials*********************** */

    public async fillCredentials(usr: string, pwd: string) {

        console.log("Fill username and password", usr + " " + pwd);

       await this.enter('//input[@name="USERNAME"]', usr) // calling the method present inside the wrapper class
       await this.enter('(//input[@class="inputLogin"])[2]', pwd) // calling the method present inside the wrapper class
        

    }
    /* ************CLick Login************************ */
    public async clickLogin() {

        console.log("Click the login button");
        await this.clicker('//input[contains(@class,"decor")]');
        

    }
}

