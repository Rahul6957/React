import { useEffect } from "react";
import { getStudent } from "./promise/PromiseExample";
import Dashboard from "./promise/Dashboard";
function App() {

    useEffect(() => {

        getStudent()

            .then(student => {
                console.log("Student:", student);
            })

            .catch(error => {
                console.log("Error:", error.message);
            })

            .finally(() => {
                console.log("Operation completed");
            });

    }, []);

    return (
        <div>
                   <Dashboard />
            <h1>Promise Practice</h1>
            <p>Check browser console for output.</p>
        </div>
    );

}

export default App;