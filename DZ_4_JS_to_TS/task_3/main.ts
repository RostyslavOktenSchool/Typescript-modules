function cylinder(h:number, r:number):number{
    let areaBase:number = 2 * Math.PI * Math.pow(r, 2);
    let areaSide:number = 2* Math.PI * r * h;
    let total:number = areaBase + areaSide;
    return total;
}

console.log(cylinder(2, 2));