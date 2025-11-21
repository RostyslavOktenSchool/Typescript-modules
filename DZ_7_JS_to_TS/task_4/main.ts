class CClient {
  id: number;
  name: string;
  surname: string;
  email: string;
  phone: string | number;
  order: string[];

  constructor(
    id: number,
    name: string,
    surname: string,
    email: string,
    phone: string | number,
    order: string[]
  ) 
    
  {
    this.id = id;
    this.name = name;
    this.surname = surname;
    this.email = email;
    this.phone = phone;
    this.order = order;
  }

}

    const clients:CClient[] = [
    new CClient(1, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new CClient(2, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new CClient(3, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new CClient(4, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new CClient(5, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new CClient(6, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new CClient(7, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new CClient(8, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new CClient(9, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    new CClient(10, 'Rostyslav', 'Lyzanchuck', 'example@gmail.com', '+1234567890', ['item1', 'item2', 'item3']),
    ];
    console.log(clients);