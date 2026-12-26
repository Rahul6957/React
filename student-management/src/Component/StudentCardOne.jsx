function StudentCardOne(props){
    return(
        <div>
            <h2>One</h2>
             <p>{props.Name}</p>
            <p>{props.Email}</p>
            <p>{props.Course}</p>
          
            <button>View Profile</button>
        </div>
    );
};


export default StudentCardOne;
