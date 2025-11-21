interface Icourse {
  title: string;
  monthDuration: number;
}

let coursesAndDurationArray:Icourse[] = [
    {title: 'JavaScript Complex', monthDuration: 5},
    {title: 'Java Complex', monthDuration: 6},
    {title: 'Python Complex', monthDuration: 6},
    {title: 'QA Complex', monthDuration: 4},
    {title: 'FullStack', monthDuration: 7},
    {title: 'Frontend', monthDuration: 4}
];

for (const element of coursesAndDurationArray) {
    if (element.monthDuration > 5){
        console.table(element.title)
    }
    
}