// Q8 – Order Processing Flow: Async Retry Mechanism
// Run with Node.js: node 08.Order_Processing_Retry.js

// The order submission succeeds or fails with a 50% probability.
function submitOrder() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.5) {
                resolve("Order submitted successfully");
            } else {
                reject(new Error("Order submission failed"));
            }
        }, 500);
    });
}

async function processOrder() {
    // Try at most three times. await waits for each attempt to finish.
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            await submitOrder();
            console.log(`Attempt ${attempt}: Success`);
            return;
        } catch (error) {
            console.log(`Attempt ${attempt}: Failed`);
        }
    }

    // Reached only when all three attempts fail.
    throw new Error("Order could not be processed");
}

processOrder()
    .catch((error) => {
        console.error("Final result:", error.message);
    });
