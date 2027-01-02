import { useContext } from "react";
import StudentContext from "./context/StudentContext";

function StudentProfile() {

    const name = useContext(StudentContext);

    return (
        <h2>Welcome {name}</h2>
    );
}

export default StudentProfile;