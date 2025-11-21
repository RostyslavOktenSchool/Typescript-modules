interface IUser {
  id: number;
  name: string;
  surname: string;
  email: string;
  phone: number | string;
}
    const user:IUser[] = [
   { id: 1, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
  { id: 2, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
  { id: 3, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
  { id: 4, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
  { id: 5, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
  { id: 6, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
  { id: 7, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
  { id: 8, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
  { id: 9, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
  { id: 10, name: "Rostyslav", surname: "Lyzanchuck", email: "example@gmail.com", phone: "+1234567890" },
    ];





    const sortusedUsers = user.sort((a, b) => a.id - b.id);
    console.log(sortusedUsers);