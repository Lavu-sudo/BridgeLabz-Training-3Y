// Q2 – Task Scheduler: Micro vs Macro Challenge
// Run with Node.js: node 02.Event_Loop_Micro_vs_Macro.js

console.log("Start");

// setTimeout schedules a callback as a macrotask.
setTimeout(() => {
    console.log("Macrotask: setTimeout callback");
}, 0);

// Promise.then schedules a callback as a microtask.
Promise.resolve().then(() => {
    console.log("Microtask: Promise callback");
});

console.log("Synchronous log");
console.log("End");

// After the current synchronous script finishes, JavaScript empties the
// microtask queue before moving to the macrotask queue. Therefore, the
// Promise callback runs before the setTimeout callback, even with 0 delay.
