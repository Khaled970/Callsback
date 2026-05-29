const multipleMessages = (
    callback: (message: string) => void
): void => {
    callback("Message 1");
    callback("Message 2");
    callback("Message 3");
};

multipleMessages((message) => {
    console.log(message);
});