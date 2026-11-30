
console.log("Start");

setTimeout(() => {
    console.log("Gloal objects ")
    console.log("Directory:", __dirname);

console.log("File:", __filename);

console.log("Node Version:", process.version);

console.log("Platform:", process.platform);

console.log("Process ID:", process.pid);
    console.log("Inside timeout");
}, 2000);

console.log("End");
