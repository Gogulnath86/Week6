import { Payment } from "./payment";
 export class CreditCard implements Payment {
    pay(amount: number): void {
        console.log(`Paying ${amount} using Credit Card`);
    }   
}
