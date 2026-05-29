const sayHelloLater = (
    callback: (message: string) => void
): void => {
    setTimeout(() => {
        callback("Hi, I am late!");
    }, 2000);
};

sayHelloLater((message) => {
    console.log(message);
});