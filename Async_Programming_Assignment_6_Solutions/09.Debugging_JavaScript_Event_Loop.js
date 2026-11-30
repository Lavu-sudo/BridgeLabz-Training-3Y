// Q9 – Debugging the Event Loop
// Run with Node.js: node 09.Debugging_JavaScript_Event_Loop.js

// Predicted output order:
// Script start
// Script end
// Promise callback
// Timeout callback

console.log("Script start");

setTimeout(() => console.log("Timeout callback"), 0);

Promise.resolve().then(() => console.log("Promise callback"));

console.log("Script end");

// Explanation:
// The two normal console.log statements run synchronously, in the current
// script. Promise.then() queues a microtask. setTimeout() queues a macrotask.
// Once synchronous code finishes, JavaScript processes the microtask queue
// before starting the next macrotask. That is why the Promise callback prints
// before the timeout callback, even though the timeout delay is zero.
