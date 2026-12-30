import { Payment } from "./payment";
 export class UnifiedPaymentInterface implements Payment {
    pay(amount: number): void {
        console.log(`Paying ${amount} using UPI`);
    }   
}
