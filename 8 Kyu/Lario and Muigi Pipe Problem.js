//list of numbers
//increase by 1
// return new list with increment
//loop
//reduce each element
function pipeFix(numbers) {
  let a = [];

  for (let i = 1; i < numbers.length; i++) {
    a.push(i);
  }
  console.log(a);
  //for (let i = 0; i < numbers.length; i++) console.log();
}
console.log(pipeFix([1, 3, 5, 6, 7, 8]));
