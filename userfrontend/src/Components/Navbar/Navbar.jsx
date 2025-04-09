import React, { useState } from 'react'
import logo from '../Assets/logo.png'
import puma from '../Assets/puma.png'
import addidas from '../Assets/addidas.png'
import nike from '../Assets/nike.png'
import threedot from '../Assets/side.png'
import { Sidebar } from "../Sidebar/Sidebar";
import {Link} from 'react-router-dom';
import'./Navbar.css'
export const Navbar = () => {

    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar=()=>{
        setSidebarOpen(!isSidebarOpen);
    }
  return (
    <div className='navbar'>
       
       <div className='one'>
       <img className='icon'src={logo} alt=""  />
       </div>

        <div className="navmenu">
            
                <li><Link to='/' style={{textDecoration:"none" , color:"black"}}>Home</Link></li>
                <li><Link to='/Addidas' style={{textDecoration:"none" , color:"black"}}><div><img className='icon_1' src={addidas} alt="" />Addidas</div></Link></li>
                <li><Link to='/Nike' style={{textDecoration:"none" , color:"black"}}><div><img className='icon_1'src={nike} alt="" />Nike</div></Link></li>
                <li><Link to='/Puma' style={{textDecoration:"none" , color:"black"}}><div><img className='icon_1'src={puma} alt="" />Puma</div></Link></li>
            
        </div>
        <div className='two'>
        <Link to="/Login"> <button className='login'>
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
