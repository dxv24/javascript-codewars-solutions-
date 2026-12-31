function checkExam(array1, array2) {
  // good luck
  let positiveMarks = 0;
  let negativeMarks = 0;
  let noMarks = 0;
  for (let i = 0; i < array1.length; i++) {
    if (array2[i] === "") {
      noMarks = noMarks + 0; // blank answer
    } else if (array1[i] === array2[i]) {
      positiveMarks = positiveMarks + 4; // correct answer
    } else {
      negativeMarks--; // wrong answer
    }
  }
  let total = negativeMarks + positiveMarks;
  if (total < 0) {
    total = 0;
  }
  return total;
}
