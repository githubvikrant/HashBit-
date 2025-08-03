//Write a function that takes two objects as arguments and merges them into one object using Object.assign(). Return the new object.

function mergeObjects(obj1, obj2) {
    return Object.assign({},obj1, obj2);
}
s
let obj1 = {
   a : 1
}

let obj2 = {
    b : 2
}
console.log(mergeObjects(obj1,obj2));  // Output: { a: 1, b: 2 }
