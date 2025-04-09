import React, { useState } from "react";
import { Link } from "react-router-dom";
import threedot from "../Assets/side.png";
import adminlogo from "../Assets/mobile.png";
import { Sidebar } from "../Sidebar/Sidebar";
import './Navbar.css'

export const Navbar = () => {

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  

  
  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="think">

        <div className="navbar">


          <div className="logo">

            <img src={adminlogo} alt="Admin Logo" />

          </div>

        <div className="navmenu">

        
            <li><Link style={{textDecoration:'none', color:'inherit'}} to="/home">Home</Link></li>
            <li><Link style={{textDecoration:'none', color:'inherit'}}  to="/upload/Nike">Nike</Link></li>
            <li><Link style={{textDecoration:'none', color:'inherit'}} to="/upload/Addidas">Addidas</Link></li>
            <li><Link style={{textDecoration:'none', color:'inherit'}} to="/upload/Puma">Puma</Link></li>
           

        </div>

        <div className="login-button">

          <button><Link style={{textDecoration:'none',backgroundColor:'inherit',color:'inherit'}} to="/admin-login">Admin Login</Link></button>

        </div>

        <div className="threedot">

          <div className="one">
          <img onClick={toggleSidebar} src={threedot} alt="Menu" />
          </div>

        </div>

      </div>

        <div className="side">
        <Sidebar isOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />
        </div>
    </div>
  
    

  );
};
