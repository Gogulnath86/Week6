import {salesforceWrapper} from "../utilitty/salesforcewrapper";
import { expect } from "@playwright/test";

export class SalesHomepage extends salesforceWrapper{
    

  async OpenSalesAnNavigateToLeadsPage(): Promise<void> {
  await this.locatorclick('button', { name: 'App Launcher' });
  await this.locatorclick('button', { name: 'View All Applications' });
  await this.page.waitForTimeout(4000);
  await this.getRole('combobox', { name: 'Search apps or items...' });
  await this.locatorclick('link', { name: 'Sales',exact: true });
  expect(this.getRoleValidation('heading', { name: /Seller Home/i }));
  await this.locatorclick('link', { name: 'Leads', exact: true });
  await this.page.waitForTimeout(2000);
  expect(this.getRoleValidation('heading', { name: /Leads My Leads/i }));

}
}
