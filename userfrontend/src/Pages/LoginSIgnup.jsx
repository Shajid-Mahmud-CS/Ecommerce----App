import React, { useEffect, useState } from 'react'
import email from '../Components/Assets/email.png'
import password  from '../Components/Assets/password.png'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import bgvideo from '../Components/Assets/bgvideo.mp4'
import axios from 'axios'
import './CSS/LoginSIgnup.css'
export const LoginSIgnup = () => {
  
  const [islogedIn, setLogedin]= useState(false);
  const navigate = useNavigate();
  const [userInfo, setUserinfo] = useState(null);
  const [formdata, setFormData]= useState({
    email:'',
    password:'',
  });

  const handleChange=(e)=>{
    setFormData({...formdata, [e.target.name]:e.target.value});
  }

  const handleSubmit = async(e)=>{
          e.preventDefault();
  
          if (!formdata.email || !formdata.password) {
            if (!formdata.email && !formdata.password) {
              alert("Email & Password missing");
            } else if (!formdata.email) {
              alert("Email missing");
            } else if (!formdata.password) {
              alert("Password missing");
            }
            setFormData({ email: '', password: '' });
            return;
          }
          else{
             const info = new FormData();
             info.append('email',formdata.email);
             info.append('password',formdata.password);
             
              try {
                const response = await axios.post(`http://localhost:5000/Auth/Login`, info, {headers:{"Content-Type": "application/json"},});
                alert("Login Successful");
                setLogedin(true);
                localStorage.setItem("login","true");
                console.log(localStorage.getItem("login"));
                localStorage.setItem("user",JSON.stringify(response.data));
                navigate('/');

              } catch (error) {
                 
                 alert("Invalid Email or Password");
                 setFormData({email:'',password:''});
                
              }
         
          }
        }

  
  return (
    <div className='form'>
      <video autoPlay loop muted className="background-video">
        <source src={bgvideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className='login-info'>
        <h1>Login</h1>
        <div><img src={email} alt="" /><input type="email" name="email" placeholder="Enter email..."id="" onChange={handleChange}/></div>
        <div><img src={password} alt="" /><input type="password" name="password" placeholder="Enter password..."id="" onChange={handleChange}/></div>
        <button onClick={handleSubmit}>Login</button>
        <p>Don't have an account ? <span >  <Link to='/Signup' style={{textDecoration:"none",color:"inherit"}}>Sign Up</Link></span></p>
      </div>
    </div>
  )
}
