const addNumbers = (
    a: number,
    b: number,
    callback: (result: number) => void
): void => {
    const result = a + b;
    callback(result);
};

addNumbers(33, 75, (result) => {
    console.log("The result is:", result);
});