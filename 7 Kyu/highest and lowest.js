function highAndLow(numbers) {
  // ...
  let num = numbers.split(" ");
  let a = [];
  for (let i = 0; i < num.length; i++) {
    a.push(Number(num[i]));
  }
  console.log(Math.min(...a), Math.max(...a));
}
console.log(highAndLow("1 2 3 4 5"));
