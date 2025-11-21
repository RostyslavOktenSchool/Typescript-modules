type TE = Array<number | string | boolean>;

const list = (element: TE): string => {
    const item = element.map(el => `<li>${el}</li>`).join('');
    return `<ul>${item}</ul>`;
};

console.log(list([22, "текст", true]));