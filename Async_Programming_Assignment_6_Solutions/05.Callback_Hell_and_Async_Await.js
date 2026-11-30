// Q5 – Frontend Rush: Avoiding Callback Hell
// Run with Node.js: node 05.Callback_Hell_and_Async_Await.js

// Version 1: Nested callbacks (callback hell).
function runCallbackPipeline() {
    console.log("Callback pipeline started");

    setTimeout(() => {
        console.log("Design completed");

        setTimeout(() => {
            console.log("Build completed");

            setTimeout(() => {
                console.log("Test completed");

                setTimeout(() => {
                    console.log("Deploy completed");

                    setTimeout(() => {
                        console.log("Celebrate!");
                    }, 1000);
                }, 1000);
            }, 1000);
        }, 1000);
    }, 1000);
}

// A reusable Promise-based stage for the async/await version.
function runStage(stageName) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${stageName} completed`);
            resolve();
        }, 1000);
    });
}

// Version 2: Same pipeline written with async/await.
async function runAsyncAwaitPipeline() {
    console.log("\\nAsync/await pipeline started");

    await runStage("Design");
    await runStage("Build");
    await runStage("Test");
    await runStage("Deploy");
    await runStage("Celebrate");

    console.log("Pipeline finished");
}

// Run the two versions one after another so their output does not overlap.
runCallbackPipeline();

setTimeout(() => {
    runAsyncAwaitPipeline();
}, 5000);

// async/await improves readability because sequential asynchronous steps
// look like ordinary top-to-bottom code. It avoids deeply nested callbacks,
// while await pauses this async function until each Promise settles.
