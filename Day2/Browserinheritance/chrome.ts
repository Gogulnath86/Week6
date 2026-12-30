import { Browser } from "./browser";

export class Chrome extends Browser {
  constructor(browserVersion: string) {
    super("Chrome", browserVersion);
  }

  openIncongintoMode(): void {
    console.log(`Opening Chrome browser in incognito mode with version ${this.browserVersion}`);
  }
  clearCache(): void {
    console.log(`Clearing cache in Chrome browser with version ${this.browserVersion}`);
  }
}   
