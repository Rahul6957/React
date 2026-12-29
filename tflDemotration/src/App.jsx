import { useState } from "react";
import StudentDashboard from "./components/StudentDashboard";
import Timer from "./components/Time";

function App() {

    const [visible, setVisible] = useState(true);

    return (
        <div>

            <button onClick={() => setVisible(prev => !prev)}>
                Show / Hide Dashboard
            </button>

            {visible && <StudentDashboard />}
<Timer></Timer>
        </div>
    );
}

export default App;