//Write a function that takes an object with properties width and height and returns the area of a rectangle (width * height).


let obj = {
    width: 5,
    height: 10
}

console.log(calculateArea(obj));  

function calculateArea(rectangle) {
    return (rectangle.width * rectangle.height);
}
