// 1. Write a function that accepts a 2 dimentional array and returns a flatten array as its value. Do not use the .flat() function when carrying out this task.
const array2D = [
  [1, 2, 3],
  [4, 5],
  [6, 7, 8, 9],
];

const flattenedArray = (array) => {
  const outcome = [];
  for (i = 0; i < array.length; i++) {
    for (j = 0; j < array[i].length; j++) {
      outcome.push(array[i][j]);
    }
  }
  return outcome;
};
console.log(flattenedArray(array2D)); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]

// 2. Write a function that accepts 3 arrays and returns an array of elements that are found/shared between the three arrays.
const array1 = [1, 2, 3, 4];
const array2 = [3, 4, 5];
const array3 = [3, 4, 5, 6];

const similar = (array1, array2, array3) => {
  const outcome = [];
  for (let i = 0; i < array1.length; i++) {
    let element = array1[i];
    if (
      array2.includes(element) &&
      array3.includes(element) &&
      !outcome.includes(element)
    ) {
      outcome.push(element);
    }
  }
  return outcome;
};
console.log(similar(array1, array2, array3)); // Output: [3, 4]

// 3. Write a function that accepts an array of elements and returns a list of unique elements. Do not use the Set or filter function when carrying out this task.
const array = [1, 3, 2, 3, 4, 5, 4, 2, 5, 6];

const uniqueNumberArray = (array) => {
  const outcome = [];
  for (let i = 0; i < array.length; i++) {
    if (!outcome.includes(array[i])) {
      outcome.push(array[i]);
    }
  }
  return outcome;
};
console.log(uniqueNumberArray(array)); // Output: [1, 3, 2, 4, 5, 6]

// 4. Write a JavaScript that accepts a string in kabeb case and returns the string in camel case.
function kebabToCamel(str) {
  let words = str.split("-");
  let outcome = words[0];
  for (let i = 1; i < words.length; i++) {
    outcome += words[i][0].toUpperCase() + words[i].slice(1);
  }
  return outcome;
}
console.log(kebabToCamel("hello-there"));
