import StudentCardOne from "./StudentCardOne";

function StudentCardTwo({Name,Email,Course,Status}){
   return( <div>
         <h2>Two</h2>
          <p>{Name}</p>
            <p>{Email="Rahul"}</p>
            <p>{Course}</p>
            <p>{Status}</p>

            <button>View Profile</button>
    </div>)
}
export default StudentCardTwo;
