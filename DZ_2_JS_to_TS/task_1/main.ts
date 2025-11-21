 interface IBook {
    id:    number;
    name:  string;
    genre: string;
}
export {};
const books:IBook[] = [
    { id: 1, name: "Кладовище мертвих тварин", genre: "detectiv"},
    { id: 2, name: "Острів страху", genre: "detectiv"},
    { id: 3, name: "Воно", genre: "horror"},
    { id: 4, name: "Планета земля", genre: "documentals"},
    { id: 5, name: "Я бачу вас цікавить пітьма", genre: "detectiv"},
    { id: 6, name: "Відьмак", genre: "adventure"},
    { id: 7, name: "Токійський гуль", genre: "horror"},
    { id: 8, name: "Атака титанів", genre: "horror"},
    { id: 9, name: "Магічна битва", genre: "triller"},
    { id: 10, name: "Остання людина на землі", genre: "adventure"},
]
console.log(books);

