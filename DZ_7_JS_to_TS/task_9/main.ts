interface ICinderella {
  name: string;
  age: number;
  footSize: number;
}
interface IPrince {
  name: string;
  age: number;
  foundShoeSize: number;
}



class Cinderella implements ICinderella {
  name: string;
  age: number;
  footSize: number;

  constructor(name: string, age: number, footSize: number) {
    this.name = name;
    this.age = age;
    this.footSize = footSize;
  }
}


class Prince implements IPrince {
  name: string;
  age: number;
  foundShoeSize: number;

  constructor(name: string, age: number, foundShoeSize: number) {
    this.name = name;
    this.age = age;
    this.foundShoeSize = foundShoeSize;
  }
}


const cinderellas: Cinderella[] = [
  new Cinderella("Василь", 19, 36),
  new Cinderella("Катя", 21, 37),
  new Cinderella("Марія", 22, 38),
  new Cinderella("Ірина", 20, 39),
  new Cinderella("Наталя", 23, 40),
  new Cinderella("Аліна", 18, 35),
  new Cinderella("Таня", 24, 41),
  new Cinderella("Люда", 25, 42),
  new Cinderella("Світлана", 26, 39),
  new Cinderella("Віка", 27, 38)
];


const prince: Prince = new Prince("Макс", 25, 38);


for (let girl of cinderellas) {
  if (girl.footSize === prince.foundShoeSize) {
    console.log(`(Цикл) Принц ${prince.name} знайшов свою попелюшку — це ${girl.name}`);
    break;
  }
}


const match = cinderellas.find(girl => girl.footSize === prince.foundShoeSize);
if (match) {
  console.log(`(find) Принц ${prince.name} знайшов свою попелюшку — це ${match.name}`);
}


declare global {
  interface Array<T> {
    myForEach(callback: (item: T, index: number, array: T[]) => void): void;
    myFilter(callback: (item: T, index: number, array: T[]) => boolean): T[];
  }
}

const typedMyForEach = function <T>(this: T[], callback: (item: T, index: number, array: T[]) => void): void {
  for (let i = 0; i < this.length; i++) {
    callback(this[i], i, this);
  }
};

const typedMyFilter = function <T>(this: T[], callback: (item: T, index: number, array: T[]) => boolean): T[] {
  const result: T[] = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

(Array.prototype as { myForEach: typeof typedMyForEach }).myForEach = typedMyForEach;
(Array.prototype as { myFilter: typeof typedMyFilter }).myFilter = typedMyFilter;


console.log("Всі попелюшки:");
cinderellas.myForEach((girl, index) => {
  console.log(`${index + 1}. ${girl.name}, розмір ноги: ${girl.footSize}`);
});


const smallFootGirls = cinderellas.myFilter(girl => girl.footSize < 38);
console.log("Попелюшки з маленьким розміром ноги (<38):");
smallFootGirls.forEach(girl => console.log(girl.name));

export {};