import { Payment } from "./payment";
 export class NetBanking implements Payment {
    pay(amount: number): void {
        console.log(`Paying ${amount} using Net Banking`);
    }   
}
