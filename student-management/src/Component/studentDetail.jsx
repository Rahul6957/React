import StudentCardThree from "./studentCardThree";


function StudentDetail(props){


    return(
        <div>
            <StudentCardThree Employe_Name="{props.name}"  Age={24} Location="{props.SecondName}"/>

        <h1>{props.name}</h1>
        <h1>{props.SecondName}</h1>
        </div>
    )
}

export default StudentDetail;