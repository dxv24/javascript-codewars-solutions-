//two integar a and b
//it can be negative or positive
// sum of these in between
//loop i = a ;
/*
sum = sum+ i

*/
function getSum(a, b) {
  let sum = 0;
  let max = Math.max(a, b);
  let min = Math.min(a, b);
  for (let i = min; i <= max; i++) {
    sum += i;
  }
  console.log(sum);
}
console.log(getSum(1, 2));
