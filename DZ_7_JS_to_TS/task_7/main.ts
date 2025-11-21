interface Driver {
  name: string;
  age: number;
}

interface CarProps {
  model: string;
  manufacturer: string;
  year: number;
  maxSpeed: number;
  engineVolume: number;
}

class Car implements CarProps {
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
myCar.increaseMaxSpeed(30);
myCar.changeYear(2022);
myCar.addDriver({ name: "Ростислав", age: 28 });
myCar.info();
