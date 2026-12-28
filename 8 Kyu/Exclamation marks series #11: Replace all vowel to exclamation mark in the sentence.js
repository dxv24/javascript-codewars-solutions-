function replace(s) {
  //coding and coding....
  let a = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];
  let b = s.split("");

  for (let i = 0; i < s.length; i++) {
    if (a.includes(b[i])) {
      b[i] = "!";
    }
  }
  console.log(b.join(""));
}
console.log(replace("hi"));
