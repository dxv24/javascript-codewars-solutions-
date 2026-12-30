function SeriesSum(n) {
  // Happy Coding ^_^
  let sum = 0;
  let val = 0;
  for (let i = 1; i <= n; i = i++) {
    sum = sum + 1 / val;
    val = val + 3;
  }
  return val;
}
console.log(SeriesSum(7));
