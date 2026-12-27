import StudentCardThree from "./studentCardThree";
import { useState } from "react";

function StudentDetail(props){
  const [Name,SetName]=useState("");
  const [Email,SetEmail]=useState("");
  const[Course,setCourse]=useState("")
    return(
        <div>
           <input type="text" value={Name}
            onChange={(e) => SetName(e.target.value)} placeholder="name" />

            <input type="Email " value={Email}
            onChange={(e) => SetEmail(e.target.value)}placeholder="Email" />

            <input type="text" value={Course}
            onChange={(e) => setCourse(e.target.value)} placeholder="Course" />

         <button onClick={() => alert(`${Name},\n${Email},\n${Course}`)}>click me</button>
        </div>
    )
}

export default StudentDetail;