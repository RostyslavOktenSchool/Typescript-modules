function sum(arr: number[]): number {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
}
let result = sum([1, 2, 10]);
console.log(result);