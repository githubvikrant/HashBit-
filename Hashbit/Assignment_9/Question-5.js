//Write a function that filters out all even numbers from an array of numbers using the filter() method. Return the new array of odd numbers

function getOddNumbers(arr) {
    return arr.filter(num => num % 2 !== 0);
}
let arr = [1, 2, 3, 4, 5, 6];
console.log(arr, " original array");
console.log(getOddNumbers(arr)," even numbers out");  // Output: [1, 3, 5]
