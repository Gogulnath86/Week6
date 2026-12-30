export class Browser {

    browserName: string;
    browserVersion: string;

    constructor(browserName: string, browserVersion: string) {
        this.browserName = browserName;
        this.browserVersion = browserVersion;
    }   
    openURL(url: string): void {
        console.log(`Opening the url ${url} in ${this.browserName} browser with version ${this.browserVersion}`);
    }   
    closeBrowser(): void {
        console.log(`Closing the ${this.browserName} browser`);
    }   
    navigateBack(): void {
        console.log(`Navigating back in ${this.browserName} browser`);
    }   

}


