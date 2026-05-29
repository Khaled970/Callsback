const orderPizza = (
    callback: (message: string) => void
): void => {
    console.log("Your pizza order is placed.");

    setTimeout(() => {
        callback("Your pizza is ready!");
    }, 3000);
};

orderPizza((message) => {
    console.log(message);
});