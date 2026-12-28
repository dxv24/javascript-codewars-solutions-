//input- [2,3,1]
//output - index
// for loop
// checks 1 element is between a[0] and a.leng

function gimme(triplet) {
  const sorted = [...triplet].sort((a, b) => a - b);
  return triplet.indexOf(sorted[1]);
}
