import { Safari} from "./safari";
import { Chrome } from "./chrome";
import { Edge } from "./edge";  

function testBrowsers(): void {

let safariBrowser = new Safari("14.0");
safariBrowser.openURL("https://www.example.com");
safariBrowser.readerMode();
safariBrowser.fullScreenMode();
safariBrowser.closeBrowser();

let chromeBrowser = new Chrome("91.0");
chromeBrowser.openURL("https://www.example.com");
chromeBrowser.openIncongintoMode();
chromeBrowser.clearCache();
chromeBrowser.closeBrowser();   

let edgeBrowser = new Edge("91.0");
edgeBrowser.openURL("https://www.example.com");
edgeBrowser.takesnapshot();
edgeBrowser.clearcookies();
edgeBrowser.closeBrowser(); 
}
testBrowsers();
