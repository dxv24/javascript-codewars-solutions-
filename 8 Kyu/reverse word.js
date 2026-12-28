function reverse(string) {
  //your code here vi
  let rev = string.split(" ");
  let b = [];
  for (let i = rev.length - 1; i >= 0; i--) {
    b.push(rev[i]);
  }
  console.log(b.join(" "));
}
console.log(reverse("Hello World"));
