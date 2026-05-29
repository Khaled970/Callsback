const helloCallback = (callback: (message: string) => void): void => {
    callback("Hello from callback!");
};

helloCallback((message) => {
    console.log(message);
});