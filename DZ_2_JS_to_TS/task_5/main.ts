interface Itemp {
  morning: number;
  day: number;
  evening: number;
}

let temps: Itemp[] = [
  { morning: 5, day: 10, evening: 15 },
  { morning: 6, day: 11, evening: 16 },
  { morning: 7, day: 12, evening: 17 },
  { morning: 8, day: 13, evening: 18 },
  { morning: 9, day: 14, evening: 19 },
  { morning: 10, day: 15, evening: 20 },
  { morning: 11, day: 16, evening: 21 },
];

let alldays: string = "За 7 днів\n";


 alldays += "День 1: ранком " + temps[0].morning + "°C, вдень " + temps[0].day + "°C, ввечері " + temps[0].evening + "°C\n";
 alldays += "День 2: ранком " + temps[1].morning + "°C, вдень " + temps[1].day + "°C, ввечері " + temps[1].evening + "°C\n";
 alldays += "День 3: ранком " + temps[2].morning + "°C, вдень " + temps[2].day + "°C, ввечері " + temps[2].evening + "°C\n";
 alldays += "День 4: ранком " + temps[3].morning + "°C, вдень " + temps[3].day + "°C, ввечері " + temps[3].evening + "°C\n";
 alldays += "День 5: ранком " + temps[4].morning + "°C, вдень " + temps[4].day + "°C, ввечері " + temps[4].evening + "°C\n";
 alldays += "День 6: ранком " + temps[5].morning + "°C, вдень " + temps[5].day + "°C, ввечері " + temps[5].evening + "°C\n";
 alldays += "День 7: ранком " + temps[6].morning + "°C, вдень " + temps[6].day + "°C, ввечері " + temps[6].evening + "°C\n";
 console.log(alldays);
 export{};