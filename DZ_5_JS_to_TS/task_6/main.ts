const list = (text:string) =>{
    return `<ul>
    <li>${text} </li>
   <li>${text} </li>
    <li>${text} </li>
    </ul>`;
}
console.log(list("Текст"));