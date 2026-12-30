import { BasePage } from "./demoOverride";

class LoginPage extends BasePage {
  override performCommonTasks(): void {
    super.performCommonTasks();
    console.log("Performing login-specific tasks on LoginPage");
    this.enterText("#username", "arun_k");
    this.enterText("#password", "********");
    this.clickElement("#login-btn");
  }
}

const basePage = new BasePage();
console.log("--- BasePage ---");
basePage.findElement("#search-box");
basePage.enterText("#search-box", "Playwright");
basePage.clickElement("#search-btn");
basePage.performCommonTasks();

const loginPage = new LoginPage();
console.log("\n--- LoginPage ---");
loginPage.performCommonTasks();
