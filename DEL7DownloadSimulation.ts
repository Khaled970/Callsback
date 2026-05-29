const download = (
    url: string,
    callback: (message: string) => void
): void => {
    console.log("Downloading...");

    setTimeout(() => {
        callback(`Downloaded data from ${url}`);
    }, 2000);
};

download("http://blabla.com", (message) => {
    console.log(message);
});