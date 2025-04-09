import React, { useState } from 'react'
import logo from '../Assets/logo.png'
import puma from '../Assets/puma.png'
import addidas from '../Assets/addidas.png'
import nike from '../Assets/nike.png'
import threedot from '../Assets/side.png'
import { Sidebar } from "../Sidebar/Sidebar";
import {Link, useNavigate, useLocation} from 'react-router-dom';
import'./Navbar.css'
export const Navbar = () => {
    const location = useLocation();
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    
    const isActive = (path)=>{
      return location.pathname===path;
    }

    const toggleSidebar=()=>{
        setSidebarOpen(!isSidebarOpen);
    }

    const HandleClick=(e)=>{
      const req = localStorage.getItem("login");
      if(req === "true"){
         
          e.preventDefault();
      }
    }
  return (
    <div className='navbar'>
       
       <div className='one'>
       <img className='icon'src={logo} alt=""  />
       </div>

        <div className="navmenu">
            
                <li><Link to='/' style={{textDecoration:"none" , color:"black",fontWeight: isActive('/Home') ? 'bold' : 'normal'}}>Home</Link></li>
                <li><Link to='/Addidas' style={{textDecoration:"none" , color:"black",fontWeight: isActive('/Addidas') ? 'bold' : 'normal'}}><div><img className='icon_1' src={addidas} alt="" />Addidas</div></Link></li>
                <li><Link to='/Nike' style={{textDecoration:"none" , color:"black",fontWeight: isActive('/Nike') ? 'bold' : 'normal'}}><div><img className='icon_1'src={nike} alt="" />Nike</div></Link></li>
                <li><Link to='/Puma' style={{textDecoration:"none" , color:"black",fontWeight: isActive('/Puma') ? 'bold' : 'normal'}}><div><img className='icon_1'src={puma} alt="" />Puma</div></Link></li>
            
        </div>
        <div className='two'>
        <Link to="/Login" onClick={HandleClick}>  <button className='login'>
            Log in
        </button></Link>
        </div>
       <div className="three">
       <img onClick={toggleSidebar} className='icon_2' src={threedot} alt="" />
       </div>
       <div className="side">
               <Sidebar isOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />
        </div>
        
    </div>
  )
}
