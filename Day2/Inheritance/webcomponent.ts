export class WebComponent {
  selector: string;

  constructor(selector: string) {
    this.selector = selector;
  }

  click(selector: string): void {
    console.log("performing the click action on the element" + this.selector);
  }

  focus(): void {
    console.log("performing the focus action on the element");
  }
}
