export class EmailFriendPage {
  constructor(page) { this.page = page; }
  async openBooks() { await this.page.getByRole('link', { name: 'Books', exact: true }).first().click(); }
  async selectBook(name) { await this.page.getByRole('link', { name, exact: true }).first().click(); }
  async emailFriend(friendEmail, message) {
    await this.page.getByRole('button', { name: /email a friend/i }).click().catch(async () => {
      await this.page.getByRole('link', { name: /email a friend/i }).click();
    });
    await this.page.locator('#FriendEmail').fill(friendEmail);
    await this.page.locator('#PersonalMessage').fill(message);
    await this.page.getByRole('button', { name: /send email/i }).click();
  }
  async verifyConfirmation() {
    await this.page.getByText(/your message has been sent|email has been sent|successfully sent/i).waitFor();
  }
}
