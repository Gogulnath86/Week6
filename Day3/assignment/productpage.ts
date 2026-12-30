import { BasePage } from "./basepage";
import { PageRules } from "./pagerules";

    
export class ProductPage extends BasePage implements PageRules {
     verifyPage():void {
        console.log("Product page verified...");
     }

     searchProduct(productName: string):void {
        console.log(`Searching for product: ${productName}`);     
    }   
     
     addtoCart(productName: string): void {
        console.log(`Adding product: ${productName} to cart`);
    }

}
