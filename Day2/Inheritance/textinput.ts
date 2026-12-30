import { WebComponent } from "./webcomponent";


export class Textinput extends WebComponent {

    value:string ="";

    enterText(text: string): void {
        this.value = text;
        console.log('Entering text: ' + this.value + ' into ' + this.selector);
    }
}
