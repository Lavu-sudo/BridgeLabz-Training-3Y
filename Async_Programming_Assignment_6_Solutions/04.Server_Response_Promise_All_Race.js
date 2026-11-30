// Q4 – DevOps Delay: Async Timeout Race
// Run with Node.js: node 04.Server_Response_Promise_All_Race.js

// Each server responds after its specified delay and can randomly fail.
function contactServer(serverName, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error(`${serverName} failed to respond.`));
            } else {
                resolve(`${serverName} responded successfully`);
            }
        }, delay);
    });
}

// Create one request for each server. The same requests are observed by
// Promise.all() and Promise.race(), so both methods track the same responses.
const serverA = contactServer("Server A", 2000);
const serverB = contactServer("Server B", 3000);

// Promise.all waits until both requests succeed. It rejects if either fails.
Promise.all([serverA, serverB])
    .then(() => {
        console.log("Deployment completed for all servers");
    })
    .catch((error) => {
        console.error("Deployment failed:", error.message);
    });

// Promise.race settles as soon as the first request settles (success or failure).
Promise.race([serverA, serverB])
    .then((firstResponse) => {
        console.log("Fastest response:", firstResponse);
    })
    .catch((error) => {
        console.error("Fastest response failed:", error.message);
    });
