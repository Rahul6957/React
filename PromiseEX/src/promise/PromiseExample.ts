export function getStudent(): Promise<string> {

    return new Promise((resolve, reject) => {

        console.log("Promise Started");

        setTimeout(() => {

            const success = true;

            if (success) {
                resolve("Ravi");
            }
            else {
                reject(new Error("Student not found"));
            }

        }, 2000);

    });

}