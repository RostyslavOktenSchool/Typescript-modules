interface Driver {
  name: string;
  age: number;
}

class Car {
  model: string;
  manufacturer: string;
  year: number;
  maxSpeed: number;
  engineVolume: number;
  driver: Driver | null;

  constructor(
    model: string,
    manufacturer: string,
    year: number,
    maxSpeed: number,
    engineVolume: number
  ) {
    this.model = model;
    this.manufacturer = manufacturer;
    this.year = year;
    this.maxSpeed = maxSpeed;
    this.engineVolume = engineVolume;
    this.driver = null;
  }

  drive(): void {
    console.log(`Їдемо зі швидкістю ${this.maxSpeed} км/год`);
  }

  info(): void {
    console.log(`Модель – ${this.model}`);
    console.log(`Виробник – ${this.manufacturer}`);
    console.log(`Рік випуску – ${this.year}`);
    console.log(`Максимальна швидкість – ${this.maxSpeed}`);
    console.log(`Об’єм двигуна – ${this.engineVolume}`);
    if (this.driver) {
      console.log(`Водій – ${this.driver.name}, ${this.driver.age} років`);
    }
  }

  increaseMaxSpeed(newSpeed: number): void {
    this.maxSpeed += newSpeed;
  }

  changeYear(newValue: number): void {
    this.year = newValue;
  }

  addDriver(driver: Driver): void {
    this.driver = driver;
  }
}

const myCar = new Car("Model S", "Tesla", 2020, 250, 100);

myCar.drive();
myCar.info();

myCar.increaseMaxSpeed(20);
console.log(`Нова максимальна швидкість: ${myCar.maxSpeed}`);

myCar.changeYear(2021);
console.log(`Новий рік випуску: ${myCar.year}`);

myCar.addDriver({ name: "Іван", age: 30 });
myCar.info();
