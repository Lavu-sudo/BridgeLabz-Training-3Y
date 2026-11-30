// Q10 – The Final Delivery: Async Pipeline Debugger
// Run with Node.js: node 10.Async_Delivery_Pipeline.js

// Each delivery step returns a Promise with a random 1–2 second delay.
// A step either resolves with its completion message or rejects with an error.
function deliveryStep(stepName, successMessage) {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;

        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error(`${stepName} failed`));
            } else {
                resolve(successMessage);
            }
        }, delay);
    });
}

function takeOrder() {
    return deliveryStep("takeOrder", "Step 1: Order taken");
}

function prepare() {
    return deliveryStep("prepare", "Step 2: Food prepared");
}

function pack() {
    return deliveryStep("pack", "Step 3: Package ready");
}

function dispatch() {
    return deliveryStep("dispatch", "Step 4: Out for delivery");
}

function deliver() {
    return deliveryStep("deliver", "Delivery completed!");
}

async function runPipeline() {
    console.log("Start Pipeline");

    try {
        // await pauses this async function until the current step's Promise
        // resolves. The next step begins only after the previous step succeeds.
        console.log(await takeOrder());
        console.log(await prepare());
        console.log(await pack());
        console.log(await dispatch());
        console.log(await deliver());
    } catch (error) {
        // A rejected Promise transfers control to this catch block.
        console.error("Pipeline failed!", error.message);
    }
}

// Calling the async function starts the pipeline. It returns a Promise.
runPipeline();

// Event-loop note: timers complete asynchronously. Their callbacks settle
// Promises, which schedule the async function's continuation as a microtask.
// This lets JavaScript continue running other work while each step is waiting.
