function createList (text:string) {
    let list:string = "<ul>";
    list += "<li>" + text + "</li>";
    list += "<li>" + text + "</li>";
    list += "<li>" + text + "</li>";
    list += "</ul>";
    document.write(list);
  }

  createList("Привіт, Ростислав!");