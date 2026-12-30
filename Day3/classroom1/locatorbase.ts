//Classroom Activity 1:

//create abstract class 
//fill() -> implement
//clear()->implement
//locator()-> unimplement
//frame() -> unimplement

export abstract class PerformActions {
    fill():void{
    console.log("Filling the element with the given value");
  }
  
    clear(): void{
    console.log("Clearing the element");
  };
  abstract locator(): void;
  abstract frame(): void;
}
