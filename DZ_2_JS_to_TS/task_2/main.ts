interface IBook {
  pageCount: number;
  name: string;
  genre: string;
}

const book_1: IBook[] = [
  { pageCount: 200, name: "Кладовище мертвих тварин", genre: "detectiv" },
];

const book_2: IBook[] = [
  { pageCount: 250, name: "Острів страху", genre: "detectiv" },
];

const book_3: IBook[] = [
  { pageCount: 300, name: "Воно", genre: "horror" },
];

const books: IBook[][] = [book_1, book_2, book_3];

console.log(books);
export {};
