import { WebComponent } from "./webcomponent";

export class Button extends WebComponent {
 override click(selector: string): void {
    super.click(selector);
    console.log("performing the click action on the element" + selector + " -additional functionality");
  }
}
