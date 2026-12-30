import { LoginPage } from "./loginpage";

export function LoginTest() {

    let lp = new LoginPage();
    lp.verifyPage();
    lp.waitForPageLoad();
    lp.getPageTitle();
    lp.enterUsername("testuser");
    lp.enterPassword("password123");
    lp.clickLoginButton();
}
LoginTest();
