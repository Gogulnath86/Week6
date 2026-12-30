
//Create an interface Payment with payment method
//pay(amount: number): void
//create 3 classes with UPI,CreditCard and NetBanking
//each class should implement payment method and provide its own implementation

export interface Payment {
    pay(amount: number): void;
}
