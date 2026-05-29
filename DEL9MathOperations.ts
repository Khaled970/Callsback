const calculateOperation = (
    a: number,
    b: number,
    operation: string,
    callback: (result: number | string) => void
): void => {

    let result: number | string;

    if (operation === "+") {
        result = a + b;
    } else if (operation === "-") {
        result = a - b;
    } else if (operation === "*") {
        result = a * b;
    } else if (operation === "/") {
        result = b !== 0 ? a / b : "Cannot divide by zero";
    } else {
        result = "Invalid operation";
    }

    callback(result);
};

calculateOperation(5, 5, "+", (r) => console.log(r));
calculateOperation(5, 5, "-", (r) => console.log(r));
calculateOperation(5, 5, "*", (r) => console.log(r));
calculateOperation(5, 5, "/", (r) => console.log(r));