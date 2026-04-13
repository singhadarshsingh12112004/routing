import React from "react";
import {Route, Routes,  } from "react-router"
import Home from "./Components/Home";
import About from "./Components/About";
import Login from "./Components/Login";
import Navbar from "./Navbar/Navbar";
import PageNotFound from "./PageNotFound";
import Collage from "./Components/Collage";
import Student from "./Components/Student";
import Department from "./Components/Department";
import Datails from "./Components/Datails";
import UserList from "./Components/UserList";
import UserDetails from "./Components/UserDetails";


function App () {
  return(
    <>

    {/* <Navbar/> */}

    {location.pathname !== "/collage" && <Navbar/>}
    <Routes>

      
      <Route path="/in/user" element={<Home />}/>
      <Route path="/in/user/about" element={<About />}/>
      <Route path="/in/user/Login" element={<Login />}/>
      <Route path="/users/list?" element={<UserList/> }/>
      {/* <Route path="/users/List" element={<UserList/> }/> */}
      <Route path="/users/:id/:name?" element={<UserDetails/> }/>

      


      <Route path="/collage" element={<Collage/>}>
      <Route path="student" element={<Student/>}/>
      <Route path="Department" element={<Department/>}/>
      <Route path="Datails" element={<Datails/>}/> 
      </Route>
      
      <Route path="/*"element={<PageNotFound/>}/>
    
    </Routes>
    <footer/>
    </>
  )

};

export default App;