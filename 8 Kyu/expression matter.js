//input  1,2,3 with + * ()
// output largest number after operation
//
function maxExpression(a, b, c) {
  let max = a + b + c;

  if (a * b * c > max) {
    max = a * b * c;
  }
  if (a + b * c > max) {
    max = a + b * c;
  }
  if (a * b + c > max) {
    max = a * b + c;
  }
  if ((a + b) * c > max) {
    max = (a + b) * c;
  }
  if (a * (b + c) > max) {
    max = a * (b + c);
  }

  return max;
}

console.log(maxExpression(1, 2, 3));
