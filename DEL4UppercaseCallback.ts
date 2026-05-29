const uppercase = (
    text: string,
    callback: (result: string) => void
): void => {
    callback(text.toUpperCase());
};

uppercase("hello", (result) => {
    console.log(result);
});