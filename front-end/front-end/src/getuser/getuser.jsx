import { useState , useEffect } from "react";
import { Link } from "react-router-dom";
import "./getuser.css"
export default function ListUser(){
const [data,setData] = useState([])
useEffect(()=>{
fetch("http://localhost:8000/api/Alluser").then(res=>res.json())
.then(users=>{console.log(users); setData(users)})
},[])
return ( <div>

 <h1> La liste des utilisateurs </h1>
 <div><Link to="/newuser" > + Add New User</Link></div>
  <table>
    
    <thead>
      <tr >
        <th>N</th>
        <th>Name</th>
        <th>Email:</th>
        <th>Address</th>
        <th>Actions:</th>
      </tr>
    </thead>
    <tbody>
    {data.map((user,index)=>{ return(

      <tr key={user._id}>
        <td>{index+1}</td>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>{user.address}</td>
        <td>
          <Link to={`/update/`+user._id}>Update</Link>

          <Link to={`deleted/`+user._id}>deleted</Link>
          

        </td>
        
      </tr>
   
    )

    })}
     </tbody>
    
  </table>

</div>

)

}