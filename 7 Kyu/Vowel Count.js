// input - lowerCase string with vowels
// output - number of vowel
// string in of vowel
// match with string
// counter
function getCount(str) {
  let count = 0;
  let a = "aeiou";
  for (let i = 0; i < str.length; i++) {
    if (a.includes(str[i])) count++;
  }
  console.log(count);
}

console.log(getCount("aegdfgdi"));
