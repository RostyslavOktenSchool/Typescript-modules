interface IClient {
  id: number;
  name: string;
  surname: string;
  email: string;
  phone: string;
  order: string[];
}

class Client implements IClient {
  id: number;
  name: string;
  surname: string;
  email: string;
  phone: string;
  order: string[];

  constructor(
    id: number,
    name: string,
    surname: string,
    email: string,
    phone: string,
    order: string[]
  ) {
    this.id = id;
    this.name = name;
    this.surname = surname;
    this.email = email;
    this.phone = phone;
    this.order = order;
  }
}

const clients: Client[] = [
    new Client(1, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new Client(2, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new Client(3, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new Client(4, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new Client(5, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new Client(6, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new Client(7, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new Client(8, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new Client(9, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new Client(10, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    ];
    const sortedClients = clients.sort((a, b) => a.order.length - b.order.length);
    console.log(sortedClients);