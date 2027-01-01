function enough(cap, on, wait) {
  // your code here
  let fit = cap - on;
  if (fit < wait) {
    return wait - fit;
  } else {
    return 0;
  }
}
console.log(enough(100, 60, 10));
