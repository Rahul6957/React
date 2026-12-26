import { useState } from 'react'

import './App.css'
import StudentCardOne from './Component/StudentCardOne';
import StudentCardTwo from './Component/StudentCardTwo';
import StudentCardThree from './Component/studentCardThree';
import StudentDetail from './Component/studentDetail';


function App() {

   const [name,setName]=useState("Ravi");
   const [secondname,setSecondName]=useState("Saloni");

  return(
     <div>
       
      <StudentDetail name="{name}" SecondName="{secondname}"/>
     </div>

  )

 

}

export default App;
