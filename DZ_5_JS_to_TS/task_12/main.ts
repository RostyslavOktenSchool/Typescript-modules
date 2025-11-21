const swap = (arr:number[], index1:number, index2:number) =>{
    let temp = arr[index1]
        arr[index1] = arr[index2]
        arr[index2] = temp
        return arr;
}
console.log(swap([10,20,30], 0, 1));