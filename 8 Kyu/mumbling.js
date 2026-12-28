function accum(s) {
  // your code
  //input string -  abcd
  //output string - A-Bb-Ccc-Dddd
  // empty array
  //loop
  // first character convert toUppercase + second stays as it is and repeat by it indexing value
  let a = [];
  for (let i = 0; i < s.length; i++) {
    a.push(s[i].toUpperCase() + s[i].toLowerCase().repeat(i));
  }
  return a.join("-");
}
console.log(accum("abcd"));
