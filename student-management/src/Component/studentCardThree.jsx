function StudentCardThree(props){
    return(
         <div>
         <h2> Three</h2>
            <p>{props.Employe_Name}</p>
            <p>{props.Age}</p>
            <p>{props.Location}</p>
            <button>View Profile</button>
    </div>
    )
}

export default StudentCardThree;