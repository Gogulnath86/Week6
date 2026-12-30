export class BasePage {
  findElement(selector: string): void {
    console.log(`Finding element: ${selector}`);
  }

  clickElement(selector: string): void {
    console.log(`Clicking element: ${selector}`);
  }

  enterText(selector: string, text: string): void {
    console.log(`Entering text "${text}" into element: ${selector}`);
  }

  performCommonTasks(): void {
    console.log("Performing common tasks on BasePage");
    this.findElement("#header");
    this.clickElement("#accept-cookies");
  }
}
