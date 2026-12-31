import { WelcomePage } from "./welcomePage";



export class HomePage extends WelcomePage{

async clickLeads(){

await this.clicker('//a[(text()="Leads")]');


}

}
