import React from "react";
import { Link } from "react-router-dom";
import user from "../Assets/user.png";
import auc from "../Assets/auc.png";
import log from "../Assets/log.png";
import './Sidebar.css';
export const Sidebar = ({ isOpen,setSidebarOpen  }) => {
  if (!isOpen) return null; 
  const handleChange=()=>{
        localStorage.removeItem("login");
        setSidebarOpen(false);
  }
  const change=()=>{
    setSidebarOpen(false)

  }

  return (
    <div className="sidebar">
      
      <div className="sidebar-content">

         <span className="go" onClick={change}><img src={user} alt="" /><li><Link style={{textDecoration:'none',color:'black'}} to="/user-info">User Information</Link></li></span> 
          <span className="go" onClick={change} ><img src={auc} alt="" /><li><Link style={{textDecoration:'none',color:'black'}} to="/user-orders">Order Details</Link></li></span>
          <span className="go" onClick={change} ><img src={auc} alt="" /><li><Link style={{textDecoration:'none',color:'black'}} to="/uploadbanner">Upload Banner</Link></li></span>
          <span className="go" onClick={handleChange} ><img src={log} alt="" /><li><Link style={{textDecoration:'none',color:'black'}} to="/admin-login">Log out</Link></li></span>
          
      </div>
    </div>
  );
};
