    import React from "react";
    import { Link, Outlet} from "react-router"
    import './Header.css'
    
    function Navbar() {
      return(
        
        <div className="header">
          <div>
          <Link className="Link" to="/in/user"><h2>Logo</h2></Link>
        </div>
        <div>
          <ul>
            <li>
          <Link className="Link" to="/in/user">Home</Link>
            </li>
            <li>
          <Link className="Link" to="/in/user/about">About</Link>
            </li>
            <li>
          <Link className="Link" to="/in/user/login">Login</Link>
            </li> 
            <li>
          <Link className="Link" to="/collage">Collage</Link>
            </li>
            <li>
          <Link className="Link" to="/users">Users</Link>
            </li><li>
          <Link className="Link" to="/users/List">List</Link>
            </li>
          </ul>
        </div>
        <Outlet/>
        </div>
        

      )
    
    };
    
    export default Navbar;
