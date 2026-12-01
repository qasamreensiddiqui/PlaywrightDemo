const {expect} = require('@playwright/test');

class HomePage {
    constructor(page) {
        this.page = page;
        this.manageOption = "//span[normalize-space()='Manage']"
        this.menu = "//img[@alt='menu']"
        this.logoutOption = "//span[normalize-space()='Logout']"
    }
    async verifyHomePage() {
        await expect(this.page.locator(this.manageOption)).toBeVisible()
    }
    async logout() {
        await this.page.click(this.menu)
        await this.page.click(this.logoutOption)
    }
}
module.exports = HomePage;