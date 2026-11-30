// Q3 – Bug Tracker: Callback to Promise Migration
// Run with Node.js: node 03.Bug_Tracker_Promise_Migration.js

// Promise-based replacement for the original callback function.
function getBugs() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const apiFailed = Math.random() < 0.3;

            if (apiFailed) {
                reject(new Error("Bug tracker API request failed."));
            } else {
                resolve(["UI glitch", "API timeout", "Login failure"]);
            }
        }, 1000);
    });
}

getBugs()
    .then((bugs) => {
        console.log("Bugs retrieved successfully:");
        console.table(bugs.map((bug, index) => ({
            "Bug No.": index + 1,
            "Bug Description": bug
        })));
    })
    .catch((error) => {
        console.error("Unable to fetch bugs:", error.message);
    });
