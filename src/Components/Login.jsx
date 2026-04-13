    
import React, { useState} from "react";


function Login() {
    const [students, setStudents] =useState([
       {
        id:1,
        name:"Adarsh",
        email:"singhadarsh1211@gmail.com",
        age: 22,
        gender:"Male",
       },
    ]);

  return (
    <div className="container">
        <h2 style={{ background:"#ff123456", color:"black",}}  >Login Page</h2>

    <div className="filters">
        <samp style={{ fontSize:"15px"}}>Male</samp>
        &nbsp;&nbsp;&nbsp;&nbsp;
        <samp style={{ fontSize:"15px"}}>Female</samp>
        &nbsp;&nbsp;&nbsp;&nbsp;
        <samp style={{ fontSize:"15px"}}>Others</samp>
    </div>

    <table border="1" cellPadding="10">
        <thead>
            <tr>
                <th>Student Id</th>
                <th>Student Name</th>
                <th>Student Email</th>
                <th>Student Age</th>
                <th>Student Gender</th>
                <th>Student Actions</th>
            </tr>
        </thead>

        <tbody>
            {students.map((std) => (
                <tr key={std.id}>
                    <td>{std.id}</td>
                    <td>{std.name}</td>
                    <td>{std.email}</td>
                    <td>{std.age}</td>
                    <td>{std.gender}</td>
                    <td>
                        <button style={{ background:"green", color:"white"}}>Update</button>
                      <button style={{ background:"red", color:"white"}} onClick={() => handleDelete(std.id)}>Delete</button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
    </div>
  );

  function handleDelete(id) {
    const newData = students.filter((item)  => item.id !== id);
    setStudents(newData);
  }
}

export default Login;
