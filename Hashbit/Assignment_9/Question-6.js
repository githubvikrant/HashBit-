//Create an object called person with properties for name, age, and occupation. Write a function that logs a greeting message using these properties.

const person = {
    name: 'Vikrant',
    age: 22,
    occupation: 'Developer'
};

function greetPerson(obj) {
    console.log(`\n Hello, my name is ${obj.name}. I am a ${obj.occupation}.\n`);
}

greetPerson(person);

