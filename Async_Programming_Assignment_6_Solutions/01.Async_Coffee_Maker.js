// Q1 – The Startup Morning: Async Coffee Maker
// Run with Node.js: node 01.Async_Coffee_Maker.js

// Returns a Promise that completes after a random delay of 1–2 seconds.
function waitForStep(message) {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;

        setTimeout(() => {
            // Simulate a possible failure.
            if (Math.random() < 0.2) {
                reject(new Error(`${message} failed.`));
            } else {
                console.log(message);
                resolve();
            }
        }, delay);
    });
}

// Promise chaining makes sure each coffee-making step starts after the previous one.
waitForStep("Water boiled")
    .then(() => waitForStep("Coffee brewed"))
    .then(() => waitForStep("Coffee poured into the cup"))
    .then(() => console.log("Coffee ready for the team!"))
    .catch((error) => {
        console.error("Coffee preparation failed:", error.message);
    });
