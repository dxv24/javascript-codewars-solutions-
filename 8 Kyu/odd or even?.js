// input - array
//output - sum of even or odd
// loop
//sum of array
//even or odd

function oddOrEven(array) {
  //enter code here
  let sum = 0;
  for (let i = 0; i < array.length; i++) {
    sum = sum + array[i];
  }
  if (sum % 2 == 0) {
    return "even";
  } else {
    return "odd";
  }
}
console.log(oddOrEven([0, 1, 4]));
