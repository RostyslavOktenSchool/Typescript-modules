interface IAuthor {
  name: string;
  age: number;
}

interface Ibook {
  pageCount: number;
  name: string;
  genre: string;
  author: IAuthor[];
}





let book_1:Ibook = {
     pageCount: 200, 
     name:"Кладовище мертвих тварин", 
     genre: "detectiv",
     author: [
        { name: "empty", age: 75},
     ]}
let book_2:Ibook = {
     pageCount: 200, 
     name:"Кладовище мертвих тварин", 
     genre: "detectiv",
     author: [
        { name: "empty", age: 75},
     ]}
let book_3:Ibook = {
     pageCount: 200, 
     name:"Кладовище мертвих тварин", 
     genre: "detectiv",
     author: [
        { name: "empty", age: 75},
     ]}
let books: Ibook[] = [book_1, book_2, book_3];

    console.log(books);
    export {};