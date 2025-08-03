// Write a function that takes an array as an argument, adds a new element to the end of the array using push(), and then removes the last element using pop(). Return the modified array.

function modifyArray(arr) {
    console.log(arr,"original array");
    arr.push('new_Element_pushed');
    console.log(arr);
    arr.pop();
    return arr;
}
console.log(modifyArray([1, 2, 3]),"elemet_popped");  // Output: [1, 2, 3]
