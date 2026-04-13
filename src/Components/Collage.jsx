import React from "react";
import { Link,NavLink, Outlet } from "react-router";


function Collage() {
  return(
    <>

    <div className="Collage" style={{textAlign:"center"}}>
      <h1 > Collage Page</h1>
       <h3><Link to="/in/user">Go Back Home Page</Link></h3>
      <NavLink className="Link" to="student">Student</NavLink>
      <NavLink className="Link" to="datails">Collage Details</NavLink>
      <NavLink className="Link" to="department">Departments</NavLink>
      <Outlet/>
      </div>
    
    
    </>
  )

};

export default Collage;