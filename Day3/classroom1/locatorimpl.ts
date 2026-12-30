//create another concrete class 
//-> implement methods
//-> create object and call the methods

import { PerformActions } from "./locatorbase";

export class PerformActionsImpl extends PerformActions {

     locator(): void{
        console.log("Locating the element using the given selector");
     };
     frame(): void{
       console.log("Switching to the specified frame");
  }
}
