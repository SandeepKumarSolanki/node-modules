const { timeEnd } = require("console");

setTimeout(() => {
    console.log('This message is displayed after 2 seconds')
}, 2000);

// With arguments
setTimeout((name) => {
    console.log(`Hello, ${name}!`);
}, 1000, 'World');

//Storing and clearing a timeout
const timeoutId = setTimeout(() => {
    console.log('This will never be displayed')
}, 5000);

//Cancel the timeout before it executes
clearTimeout(timeoutId);
console.log('Timeout has been canceled');