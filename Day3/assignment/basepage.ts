import { PageRules } from "./pagerules";
export abstract class BasePage implements PageRules  {

    waitForPageLoad(): void {
        console.log("Waiting for the page to load...");
    }
    getPageTitle(): void {
        console.log("Getting the page title...");
    }   
    abstract verifyPage(): void;
}
