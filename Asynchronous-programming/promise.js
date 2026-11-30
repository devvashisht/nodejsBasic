
const getData = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Data received successfully");
    } else {
        reject("Something went wrong");
    }
});

getData
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Operation completed");
    });
