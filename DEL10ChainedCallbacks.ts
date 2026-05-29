const step1 = (callback: (data: string) => void): void => {
    setTimeout(() => {
        console.log("Step 1 done");
        callback("Step 1 done");
    }, 1000);
};

const step2 = (data: string, callback: (data: string) => void): void => {
    setTimeout(() => {
        console.log("Step 2 done");
        callback("Step 2 done");
    }, 1000);
};

const step3 = (data: string): void => {
    setTimeout(() => {
        console.log("Step 3 done");
    }, 1000);
};

step1((data1) => {
    step2(data1, () => {
        step3("Step 3 start");
    });
});