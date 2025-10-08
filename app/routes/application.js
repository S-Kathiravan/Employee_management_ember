// app/routes/application.js
import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default class ApplicationRoute extends Route {
  @service store;

  model() {
    this.store.push({
      data: [
        {
          id: 1,
          type: 'user',
          attributes: { username: 'emp1', password: 'pass1', role: 'employee' },
          relationships: { employee: { data: { type: 'employee', id: '1' } } },
        },
        {
          id: 2,
          type: 'user',
          attributes: { username: 'emp2', password: 'pass2', role: 'employee' },
          relationships: { employee: { data: { type: 'employee', id: '2' } } },
        },
        {
          id: 3,
          type: 'user',
          attributes: { username: 'emp3', password: 'pass3', role: 'employee' },
          relationships: { employee: { data: { type: 'employee', id: '3' } } },
        },
        {
          id: 4,
          type: 'user',
          attributes: { username: 'emp4', password: 'pass4', role: 'employee' },
          relationships: { employee: { data: { type: 'employee', id: '4' } } },
        },
        {
          id: 5,
          type: 'user',
          attributes: { username: 'emp5', password: 'pass5', role: 'employee' },
          relationships: { employee: { data: { type: 'employee', id: '5' } } },
        },
        {
          id: 6,
          type: 'user',
          attributes: { username: 'emp6', password: 'pass6', role: 'employee' },
          relationships: { employee: { data: { type: 'employee', id: '6' } } },
        },
        {
          id: 7,
          type: 'user',
          attributes: { username: 'emp7', password: 'pass7', role: 'employee' },
          relationships: { employee: { data: { type: 'employee', id: '7' } } },
        },
        {
          id: 8,
          type: 'user',
          attributes: { username: 'emp8', password: 'pass8', role: 'employee' },
          relationships: { employee: { data: { type: 'employee', id: '8' } } },
        },
        {
          id: 9,
          type: 'user',
          attributes: { username: 'emp9', password: 'pass9', role: 'employee' },
          relationships: { employee: { data: { type: 'employee', id: '9' } } },
        },
        {
          id: 10,
          type: 'user',
          attributes: {
            username: 'emp10',
            password: 'pass10',
            role: 'employee',
          },
          relationships: { employee: { data: { type: 'employee', id: '10' } } },
        },
        {
          id: 11,
          type: 'user',
          attributes: {
            username: 'emp11',
            password: 'pass11',
            role: 'employee',
          },
          relationships: { employee: { data: { type: 'employee', id: '11' } } },
        },
        {
          id: 12,
          type: 'user',
          attributes: {
            username: 'emp12',
            password: 'pass12',
            role: 'employee',
          },
          relationships: { employee: { data: { type: 'employee', id: '12' } } },
        },
        {
          id: 13,
          type: 'user',
          attributes: {
            username: 'emp13',
            password: 'pass13',
            role: 'employee',
          },
          relationships: { employee: { data: { type: 'employee', id: '13' } } },
        },
        {
          id: 14,
          type: 'user',
          attributes: {
            username: 'emp14',
            password: 'pass14',
            role: 'employee',
          },
          relationships: { employee: { data: { type: 'employee', id: '14' } } },
        },
        {
          id: 15,
          type: 'user',
          attributes: {
            username: 'emp15',
            password: 'pass15',
            role: 'employee',
          },
          relationships: { employee: { data: { type: 'employee', id: '15' } } },
        },
        {
          id: 16,
          type: 'user',
          attributes: { username: 'admin', password: 'admin', role: 'admin' },
        },
      ],
    });

    this.store.push({
      data: [
        {
          id: 1,
          type: 'employee',
          attributes: {
            username: 'emp1',
            email: 'johndoe@gmail.com',
            name: 'John Doe',
            age: 25,
            phone: '1234567890',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Book Reading',
          },
          relationships: { user: { data: { type: 'user', id: '1' } } },
        },
        {
          id: 2,
          type: 'employee',
          attributes: {
            username: 'emp2',
            email: 'janesmith@gmail.com',
            name: 'Jane Smith',
            age: 28,
            phone: '1234567891',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Bike riding',
          },
          relationships: { user: { data: { type: 'user', id: '2' } } },
        },
        {
          id: 3,
          type: 'employee',
          attributes: {
            username: 'emp3',
            email: 'michael@gmail.com',
            name: 'Michael Johnson',
            age: 30,
            phone: '1234567892',
            present: false,
            address:'123/456,7th street,City 8',
            hobby: 'Cooking',
          },
          relationships: { user: { data: { type: 'user', id: '3' } } },
        },
        {
          id: 4,
          type: 'employee',
          attributes: {
            username: 'emp4',
            email: 'emilyDavis@gmail.com',
            name: 'Emily Davis',
            age: 27,
            phone: '1234567893',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Book Reading',
          },
          relationships: { user: { data: { type: 'user', id: '4' } } },
        },
        {
          id: 5,
          type: 'employee',
          attributes: {
            username: 'emp5',
            email: 'wilson@gmail.com',
            name: 'David Wilson',
            age: 32,
            phone: '1234567894',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Bike riding',
          },
          relationships: { user: { data: { type: 'user', id: '5' } } },
        },
        {
          id: 6,
          type: 'employee',
          attributes: {
            username: 'emp6',
            email: 'sophiaM@gmail.com',
            name: 'Sophia Martinez',
            age: 24,
            phone: '1234567895',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Cooking',
          },
          relationships: { user: { data: { type: 'user', id: '6' } } },
        },
        {
          id: 7,
          type: 'employee',
          attributes: {
            username: 'emp7',
            email: 'daniel@gmail.com',
            name: 'Daniel Anderson',
            age: 29,
            phone: '1234567896',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Book Reading',
          },
          relationships: { user: { data: { type: 'user', id: '7' } } },
        },
        {
          id: 8,
          type: 'employee',
          attributes: {
            username: 'emp8',
            email: 'ot@gmail.com',
            name: 'Olivia Thomas',
            age: 26,
            phone: '1234567897',
            present: false,
            address: '7123/456,7th street,City 8',
            hobby: 'Bike riding',
          },
          relationships: { user: { data: { type: 'user', id: '8' } } },
        },
        {
          id: 9,
          type: 'employee',
          attributes: {
            username: 'emp9',
            email: 'jamestaylor@gmail.com',
            name: 'James Taylor',
            age: 31,
            phone: '1234567898',
            present: false,
            address:'123/456,7th street,City 8',
            hobby: 'Cooking',
          },
          relationships: { user: { data: { type: 'user', id: '9' } } },
        },
        {
          id: 10,
          type: 'employee',
          attributes: {
            username: 'emp10',
            email: 'isabella@gmail.com',
            name: 'Isabella Lee',
            age: 23,
            phone: '1234567899',
            present: false,
            address: '9123/456,7th street,City 8',
            hobby: 'Book Reading',
          },
          relationships: { user: { data: { type: 'user', id: '10' } } },
        },
        {
          id: 11,
          type: 'employee',
          attributes: {
            username: 'emp11',
            email: 'warner@gmail.com',
            name: 'David Warner',
            age: 30,
            phone: '1234567892',
            present: false,
            address:'123/456,7th street,City 8',
            hobby: 'Cricket',
          },
          relationships: { user: { data: { type: 'user', id: '11' } } },
        },
        {
          id: 12,
          type: 'employee',
          attributes: {
            username: 'emp12',
            email: 'ronaldo@gmail.com',
            name: 'Cristiano Ronaldo',
            age: 40,
            phone: '1234567893',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Football',
          },
          relationships: { user: { data: { type: 'user', id: '12' } } },
        },
        {
          id: 13,
          type: 'employee',
          attributes: {
            username: 'emp13',
            email: 'lionelmesssi@gmail.com',
            name: 'Lionel Messi',
            age: 36,
            phone: '1234567894',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Soccer',
          },
          relationships: { user: { data: { type: 'user', id: '13' } } },
        },
        {
          id: 14,
          type: 'employee',
          attributes: {
            username: 'emp14',
            email: 'neymarjr@gmail.com',
            name: 'Neymar Jr',
            age: 30,
            phone: '1234567895',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Football',
          },
          relationships: { user: { data: { type: 'user', id: '14' } } },
        },
        {
          id: 15,
          type: 'employee',
          attributes: {
            username: 'emp15',
            email: 'msd@gmail.com',
            name: 'M S Dhoni',
            age: 42,
            phone: '1234567896',
            present: false,
            address: '123/456,7th street,City 8',
            hobby: 'Cricket , Football',
          },
          relationships: { user: { data: { type: 'user', id: '15' } } },
        },
      ],
    });

    return [];
  }
  redirect = () => {
    this.transitionTo('login');
  };
}
