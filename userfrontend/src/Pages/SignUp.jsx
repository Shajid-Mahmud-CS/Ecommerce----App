import React, { useState } from 'react'
import user from '../Components/Assets/user.png'
import age from '../Components/Assets/age.png'
import dob from '../Components/Assets/calendar.png'
import password from '../Components/Assets/password.png'
import gender from '../Components/Assets/genders.png'
import location from '../Components/Assets/location.png'
import phone from '../Components/Assets/phone.png'
import email from '../Components/Assets/email.png'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import second from '../Components/Assets/second.mp4'
import axios from 'axios';
import './CSS/SignUp.css';

export const SignUp = () => {
    const navigate = useNavigate(); 
    const [fileName, setFileName] = useState("");

    const [formData, setFormData]= useState({
        name:'',
        gender:'',
        age:'',
        image:null,
        dob:'',
        location:'',
        phone:'',
        email:'',
        password:'',
        conpassword:'',
    });

    const handleChange=(e)=>{
        setFormData({...formData, [e.target.name]:e.target.value});
    }
    const handleFileChange=(e)=>{
        setFormData({...formData, image:e.target.files[0]});
        setFileName(e.target.files[0].name);
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();

        if(!formData.name || !formData.phone || !formData.gender || !formData.age || !formData.email || !formData.dob || !formData.password || !formData.conpassword || !formData.location){
             alert("please Fill up all information");
             return;
        }
        else{
            if(formData.password === formData.conpassword)
            {
                const info = new FormData();
                info.append("name", formData.name);
                info.append("age",formData.age);
                info.append("phone", formData.phone);
                info.append("dob",formData.dob);
                info.append("image",formData.image);
                info.append("gender",formData.gender);
                info.append("email",formData.email);
                info.append("location",formData.location);
                info.append("password",formData.password);
                
                try {
                    
                    const response = await axios.post(`http://localhost:5000/Registration`, info, {headers:{"Content-Type":"multipart/form-data"}});
                    setFormData({ name: '', age:'', dob: '', location: '', image: null, gender:'', phone:'',email:'',conpassword:'' });
                    alert("Registration Successfull");
                   
                    navigate('/');
                    
                    

                } catch (error) {
                   
                    alert("An error occurred: " + (error.response ? error.response.data : error.message));
                    
                }

            }
            else{
                alert("Password Mismatched");
            }
        }
       
        

    }


  return (
    <div className='signupform'>
         <video autoPlay loop muted className="background-video">
                <source src={second} type="video/mp4" />
                Your browser does not support the video tag.
        </video>

        <div className="signup-info">
             <h1>Sign Up</h1>
                    <div><img src={user} alt="" /><input type="text" name="name" placeholder='Enter name' id="" onChange={handleChange}/></div>
                    <div><img src={age} alt="" /><input type="number" name="age" id="" placeholder='Enter age' onChange={handleChange}/></div>
                    <div><img src={dob} alt="" /><input type="date" name="dob" placeholder='Enter dob' id="" onChange={handleChange} /></div>
                    <div>
                        <img src={gender} alt="" />
                        <input type="text" list="gender" name="gender" placeholder='Gender' id=""onChange={handleChange} />
                        <datalist id="gender">
                        <option value="Male" />
                        <option value="Female" />
                        <option value="Third Gender" />
                        <option value="Not Specified" />
                        </datalist>
                    </div>
                    <div>
                        <img src={location} alt="" />
                        <input type="text" List="location" name="location" placeholder='Location' id="" onChange={handleChange} />
                        <datalist id="location">
                        <option value="Bangladesh" />
                        <option value="Usa" />
                        <option value="Canada" />
                        <option value="India" />
                        <option value="New Zealand" />
                        <option value="Australia" />
                        <option value="England"><img src={user} alt="" /></option>
                        <option value="Rest of the world" />

                        </datalist>
                    </div>
                    <div><img src={phone} alt="" /><input type="tel" name="phone"placeholder='Phone no' id="" onChange={handleChange} /></div>
                    <div><img src={email} alt="" /><input type="email" name="email"placeholder='Enter email' id=""onChange={handleChange} /></div>
                    <div><img src={password} alt="" /><input type="password" name="password" placeholder='Enter password'id=""onChange={handleChange} /></div>
                    <div><img src={password} alt="" /><input type="password" name="conpassword" placeholder='Confirm password'id=""onChange={handleChange} /></div>
                    <div id='img-up'>
                    <input 
                        type="file" 
                        id="fileInput" 
                        accept="image/*" 
                        onChange={handleFileChange} 
                        style={{ display: 'none' }} 
                        />
                        <label htmlFor="fileInput" className="custom-file-upload">
                        Choose File
                        </label>
                        {fileName && <p className="file-name">{fileName}</p>}
                    </div>

                    <button onClick={handleSubmit}>Sign up</button>
                    <p>Already have an account ? <span >  <Link to='/Login' id='special' style={{textDecoration:"none",color:"inherit"}}>Log in</Link></span></p>
                    
                    

        </div>
    </div>
  )
}
