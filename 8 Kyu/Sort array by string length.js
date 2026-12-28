function sortByLength(array) {
  // Return an array containing the same strings,
  // ordered from shortest to longest
  //
  //input string
  //output
  let shortest = array[0].length;
  let newArray = [];

  for (i = 1; i < array.length; i++) {
    if (array[i].length < shortest) {
      shortest = array[i].length;
    }
    console.log(shortest);
  }
}
console.log(sortByLength(["Telescopes", "Glasses", "Eyes", "Monocles"]));
