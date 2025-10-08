import Model, { attr, belongsTo } from '@ember-data/model';

export default class EmployeeModel extends Model {
  @attr('string') username;
  @attr('string') name;
  @attr('string') email;
  @attr('number') age;
  @attr('string') phone;
  @attr('boolean') present;
  @attr('string') address;
  @attr('string') hobby;
  @belongsTo('user') user;
}
