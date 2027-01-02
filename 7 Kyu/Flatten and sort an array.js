/*
two dimensional array
output return one array with ascending order
*/
let b = function flattenAndSort(array) {
  let a = [];
  for (let i = 0; i < array.length; i++) {
    a = a.concat(array[i]);
  }
  return a.sort((x, y) => x - y);
};
console.log(b([3, 5, [2, 4], 1]));
