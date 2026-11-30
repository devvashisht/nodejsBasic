
function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 1,
                name: "Rahul"
            });
        }, 1000);
    });
}

async function displayUser() {
    try {
        const user = await getUser();

        console.log(user);
    } catch (error) {
        console.log(error);
    }
}

displayUser();
