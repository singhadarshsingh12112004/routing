import React from "react";
import { Link } from "react-router";


 export default function UserList() {
    const userData=[
      {id:1,name:'Adarsh'},
      {id:2,name:'Debu'},
      {id:3,name:'Harshit'},
      {id:4,name:'Naman'},
      {id:5,name:'Vishnu'},
      {id:6,name:'Govind'},
 ]

  return<div style={{ margin: 20}}>
      <h1 > UserDetails Page</h1>
      {
        userData.map((item) => (
          <div>
            <h4><Link to={"/users/"+item.id}>{item.name}</Link></h4>
          </div>
        ))
      };<h1 > UserDetails Page With Name in URL</h1>
      {
        userData.map((item) => (
          <div>
            <h4><Link to={"/users/"+item.id+"/"+item.name}>{item.name}</Link></h4>
          </div>
        ))
      };

      
      </div>
    
    
  
  

};

