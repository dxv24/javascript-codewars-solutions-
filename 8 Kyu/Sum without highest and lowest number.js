function sumArray(array) {
  if (!array || array.length <= 2) return 0;
  let min = array[0];
  let max = array[0];
  let sum = array[0];

  for (let i = 1; i < array.length; i++) {
    sum = sum + array[i];

    if (array[i] < min) {
      min = array[i];
    }

    if (array[i] > max) {
      max = array[i];
    }
  }

  return sum - min - max;
}
console.log(sumArray([1, 2, 3, 4]));
