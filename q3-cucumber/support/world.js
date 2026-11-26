import { setWorldConstructor, World } from '@cucumber/cucumber';

export class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.browser = null;
    this.context = null;
    this.page = null;
    this.data = null;
    this.registeredEmail = null;
    this.registeredPassword = null;
    this.selectedProduct = 'Computing and Internet';
  }
}

setWorldConstructor(CustomWorld);
