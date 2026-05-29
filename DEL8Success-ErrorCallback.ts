const randomResult = (
    success: (message: string) => void,
    error: (message: string) => void
): void => {

    const random = Math.random();

    if (random > 0.5) {
        success("Success!");
    } else {
        error("Something went wrong!");
    }
};

randomResult(
    (msg) => console.log("SUCCESS:", msg),
    (msg) => console.log("ERROR:", msg)
);