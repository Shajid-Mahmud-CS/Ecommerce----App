import React from 'react'
import log from '../Assets/log.png'
import auc from '../Assets/auc.png'
import cart from '../Assets/cart.png'
import gear from '../Assets/gear.png'
import { Link, useNavigate } from 'react-router-dom';
import './Sidebar.css'

export const Sidebar = ({ isOpen, setSidebarOpen }) => {
  const navigate = useNavigate();  // Move useNavigate here to ensure it follows the rules

  if (!isOpen) {
    return null;
  }

  const Change = () => {
    setSidebarOpen(false);
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.clear(); // Clears all data in localStorage
    navigate('/Login'); // Redirect to the login page after logout
  };

  return (
    <div onClick={Change} className='sidebar'>
      <li>
        <Link to='/ProfileSettings' style={{ textDecoration: "none", color: "black" }}>
          <div className='sidetext'><img src={gear} alt="" />Profile Settings</div>
        </Link>
      </li>
      <li>
        <Link to='/CartItem' style={{ textDecoration: "none", color: "black" }}>
          <div className='sidetext'><img src={cart} alt="" />Cart Item</div>
        </Link>
      </li>
      <li>
        <Link to='/OrderRequest' style={{ textDecoration: "none", color: "black" }}>
          <div className='sidetext'><img src={auc} alt="" />Order Request</div>
        </Link>
      </li>
      <li>
        <div onClick={handleLogout} style={{ textDecoration: "none", color: "black" }}>
          <div className='sidetext'><img src={log} alt="" />Log Out</div>
        </div>
      </li>
    </div>
  );
}
