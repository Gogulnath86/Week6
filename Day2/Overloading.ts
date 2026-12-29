class OverLoading {
    async reportStep(msg: string, status: string): Promise<void>;
    async reportStep(msg: string, status: string, snap: boolean): Promise<void>;
    async reportStep(msg: string, status: string, snap?: boolean): Promise<void> {
        if (snap !== undefined) {
            console.log(`Step: ${msg} Status: ${status} Snap: ${snap}`);
        } else {
            console.log(`Step: ${msg} Status: ${status}`);
        }
    }
}

let rs = new OverLoading();
rs.reportStep("Login", "Pass");
rs.reportStep("Login", "Pass", true);
