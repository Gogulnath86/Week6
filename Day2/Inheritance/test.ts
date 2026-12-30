import { Button } from "./button";
import { Textinput } from "./textinput";

function testComponents(): void {
  const submitButton = new Button("#submit-btn");
  const usernameInput = new Textinput("#username-input");

  submitButton.click("#submit-btn");
  usernameInput.enterText("arun_k");
  console.log(`Stored value: ${usernameInput.value}`);
}

testComponents();
