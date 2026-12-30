import { BasePage } from "./basepage";
import { PageRules } from "./pagerules";

export class LoginPage extends BasePage implements PageRules {
    verifyPage(): void {
        console.log("login page verified...");
    }

    enterUsername(username: string): void {
        console.log(`Entered username: ${username}`);
    }

    enterPassword(password: string): void {
        console.log(`Entered password: ${password}`);
    }   

    clickLoginButton(): void {
        console.log("Clicked on login button");
    }   

}
