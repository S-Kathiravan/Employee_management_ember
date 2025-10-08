import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';

export default class LoginService extends Service {
  @tracked isvalid = false;
  @tracked currentUser = null;
  @service store;
   login(username, password) {
    let users =  this.store.peekAll('user');
    let user = users.find((u) => {
      if (u.username == username && u.password == password) {
        return true;
      }
    });

    if (user) {
      this.isvalid = true;
      if (user.role == 'employee') {
        this.currentUser = user;
      } else {
        this.currentUser = user;
      }
      return true;
    } else {
      this.isvalid = false;
      this.currentUser = null;
      return false;
    }
  }

  logout() {
    this.isvalid = false;
    this.currentUser = '';
  }
}
