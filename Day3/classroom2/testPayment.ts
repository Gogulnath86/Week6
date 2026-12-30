import { UnifiedPaymentInterface } from "./UPI";
import { CreditCard } from "./CC";
import { NetBanking } from "./NB";  

async function TestPayment() {
    const upi = new UnifiedPaymentInterface();
    upi.pay(1000);

    const cc = new CreditCard();
    cc.pay(2000);

    const nb = new NetBanking();
    nb.pay(3000);
}   

TestPayment();
