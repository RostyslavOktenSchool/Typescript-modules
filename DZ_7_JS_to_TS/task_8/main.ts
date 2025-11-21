interface IPrince {
  name: string;
  age: number;
  foundShoeSize: number;
}

interface ICinderella {
  name: string;
  age: number;
  footSize: number;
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

const cinderellas: ICinderella[] = [
  new Cinderella("Оля", 19, 36),
  new Cinderella("Катя", 21, 37),
  new Cinderella("Марія", 22, 38),
  new Cinderella("Ірина", 20, 39),
  new Cinderella("Наталя", 23, 40),
  new Cinderella("Аліна", 18, 35),
  new Cinderella("Таня", 24, 41),
  new Cinderella("Люда", 25, 42),
  new Cinderella("Світлана", 26, 39),
  new Cinderella("Віка", 27, 38),
];

const prince = new Prince("Макс", 25, 38);

for (const girl of cinderellas) {
  if (girl.footSize === prince.foundShoeSize) {
    console.log(`(Цикл) Принц ${prince.name} знайшов свою попелюшку — це ${girl.name}`);
    break;
  }
}

const match = cinderellas.find(girl => girl.footSize === prince.foundShoeSize);
if (match) {
  console.log(`(find) Принц ${prince.name} знайшов свою попелюшку — це ${match.name}`);
}
