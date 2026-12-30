import { Browser } from "./browser";

export class Edge extends Browser {
  constructor(browserVersion: string) {
    super("Edge", browserVersion);
  }

  takesnapshot(): void {
    console.log(`Taking snapshot in Edge browser with version ${this.browserVersion}`);
  }
  clearcookies(): void {
    console.log(`Clearing cookies in Edge browser with version ${this.browserVersion}`);
  }
} 
