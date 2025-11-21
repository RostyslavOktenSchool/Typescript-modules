const getMin = (array: number[]): number => {
  let min = array[0];
  for (let i = 1; i < array.length; i++) {
    if (array[i] < min) {
      min = array[i];
    }
  }
  return min;
};

console.log(getMin([22, 1, 5, 2]));