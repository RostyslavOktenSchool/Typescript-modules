let listOfItems:string[] = ["html", "css", "javascript", "mysql", "mongodb", "react", "angular", "node.js"];
for (const courses of listOfItems) {
    
    document.write(`
        
        <ul>
            <li>
                ${courses}
            </li>
        </ul>
        
    `);


}