import Component from '@glimmer/component';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';

export default class NavbarComponent extends Component {
  @service login;
  @service store;
  @service router;
  @tracked username = '';
  @tracked password = '';
  @tracked role = '';
  @tracked isAdmin = this.login.currentUser.role == 'admin';

  @action
  logoutnow() {
    this.login.logout();
    this.router.transitionTo('login');
  }

  adduser = (event) => {
    event.preventDefault();
    let newuser = this.store.createRecord('user', {
      username: this.username,
      password: this.password,
      role: this.role,
    });
    if (this.username.trim(' ') == '' || this.password.trim(' ') == '') {
      alert('Username or Password cannot be empty');
      this.username = '';
      this.password = '';
      this.role = '';
    } else if (this.role != 'employee' && this.role != 'admin') {
      alert('Role must either be employee or admin');
      this.username = '';
      this.password = '';
      this.role = '';
    } else {
      newuser.save();
      this.username = '';
      this.password = '';
      this.role = '';
      alert('New user added');
    }
  };
}
