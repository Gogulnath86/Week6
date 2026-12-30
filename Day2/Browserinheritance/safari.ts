import { Browser } from "./browser";

export class Safari extends Browser {
  constructor(browserVersion: string) {
    super("Safari", browserVersion);
  }
  readerMode(): void {
    console.log(`Enabling reader mode in Safari browser with version ${this.browserVersion}`);
  } 
  fullScreenMode(): void {
    console.log(`Enabling full screen mode in Safari browser with version ${this.browserVersion}`);
  } 
}
