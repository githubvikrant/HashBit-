
// Write a JavaScript function that declares a variable using let, const, and var.
// What is the difference in scope for each?

function scopeExample() {
    if (true) {
        var x = 'var ';     // function scoped
        let y = 'let ';     // block scoped
        const z = 'const '; // block scoped
        console.log(x, y, z," :working inside the block");     // works here
    }
    console.log("only (",x,") working oudide the block");  // works
    try { 
        console.log(y);
        console.log(z); 
    } catch (error) {
        console.log("let : Block Scoped");
        console.log("const : Block Scoped");
    }
    
}
scopeExample();
