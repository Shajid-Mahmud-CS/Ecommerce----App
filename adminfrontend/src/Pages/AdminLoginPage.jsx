import React, { useState } from 'react'
import key from '../Components/Assets/key.png'
import user from '../Components/Assets/user.png'
import gear from '../Components/Assets/gear.png'
import { useNavigate } from 'react-router-dom'
import"./CSS/AdminLoginPage.css"

export const AdminLoginPage = () => {

  const [username, setusername] = useState("");
  
  const [password, setpassword]=useState("");

  const navigate = useNavigate();

  const tryLogin=()=>{
    if(!username || !password){
      alert("Invalid Username or Password");
    }
    else if (username ==="admin2025" && password ==="admin2025"){
      localStorage.setItem("login","true");
      navigate("/home");
    }
    else{
      localStorage.setItem("login","false");
      alert("Login Unsuccessfull");
    }
  }





  return (
    <div className='admin'>
        
        <div className="info">
          
        
             <span><h1>Admin</h1> <img src={gear} alt="" /></span>
             <span><img src={user} alt="" /><input type="text" name="name" value={username} onChange={(e)=> setusername(e.target.value)} /></span>
             <span><img src={key} alt="" /><input type="password" name="password" value ={password} onChange={(e)=> setpassword(e.target.value)} /></span>
            
            
             <button onClick={tryLogin} className='but'>Log In</button>
        </div>
     
    </div>
  )
}
