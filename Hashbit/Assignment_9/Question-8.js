//Given an object with various properties, write a function that returns an array of the object’s keys using Object.keys().

function getObjectKeys(obj) {
    return Object.keys(obj);
}
function getObjectValues(obj) {
    return Object.values(obj);
}

let obj = {
  a: 1,
  b: 2,
  c: 3
}
console.log(getObjectKeys(obj));  // Output: ['a', 'b', 'c']
console.log(getObjectValues(obj));  // Output: ['1', '2', '3']
