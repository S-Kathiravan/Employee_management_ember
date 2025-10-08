import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';

export default class LoginController extends Controller {
  @service login;
  @tracked username;
  @tracked password;
  @action
  handleLogin(event) {
    event.preventDefault();

    let success = this.login.login(this.username, this.password);
    if (success) {
      this.transitionToRoute('dashboard');
    } else {
      alert('Invalid username or password!');
    }
    this.username = '';
    this.password = '';
  }
}
