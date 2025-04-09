import React, { useState } from 'react'
import { useParams } from 'react-router-dom';
import"./CSS/UploadPage.css";
import axios from 'axios';


export const UploadPage = () => {

  const {category}=useParams();

  const [formData,setFormData] = useState({
    name:'',
    category:  '',
    oldprice:'',
    newprice: '',
    image: null,
    description:'',
    stok:'',
    popular:false,
    latest:false,
  });

  const handleChange =(e)=>{
    setFormData({...formData, [e.target.name]:e.target.value});
  }
  
  const handleFileChange =(e)=>{
    setFormData({...formData, image:e.target.files[0]});
  }

  const handleSubmit=async(e)=> {
      e.preventDefault();

      if (!formData.name || !formData.category || !formData.oldprice || !formData.newprice || !formData.image || !formData.description ||!formData.stok) {
        alert("Please fill in all fields.");
        return;
      }
      
      const data = new FormData();
      data.append("name", formData.name);
      data.append("category", formData.category);
      data.append("newprice", formData.newprice);
      data.append("oldprice",formData.oldprice);
      data.append("image", formData.image);
      data.append("description", formData.description);
      data.append("stok", formData.stok);
      data.append("popular", formData.popular ? "true" : "false");
      data.append("latest", formData.latest ? "true" : "false");

      try {

        const response = await axios.post("http://localhost:5000/upload", data , {headers: {"Content-Type":"multipart/form-data"},});

          setFormData({ name: '', category:'', oldprice: '', newprice: '', image: null, description:'', stok:'' });
          alert("Product Uploaded Successfull");
      
      } catch (error) {
        alert("Upload Failed! " + (error.response ? error.response.data.details : error.message));
        console.log("Upload Error : ", error);
       
      }


  }


  return (
    <div className="q-upload">
      <div className='p-Upload'>
      <p>Upload Product Of {category}</p>
      <div className='form'>
      <input type="text" name="name" value={formData.name} placeholder='Product name' onChange={handleChange} />
      <input type="text" name="category" value={formData.category} placeholder='Category' onChange={handleChange}/>
      <input type="number" name="oldprice" value={formData.oldprice} placeholder='Old price' onChange={handleChange}/>
      <input type="number"  name = "newprice" value={formData.newprice} placeholder='New price' onChange={handleChange}/>
      <input type="text"  name = "description" value={formData.description} placeholder='Description' onChange={handleChange} />
      <input type="number"  name = "stok" value={formData.stok} placeholder='Stok' onChange={handleChange}/>
      <div className='hello'>
      <input type='file' accept="image/*" onChange={handleFileChange}/>
      </div>
      </div>
      <div className="box2">
        <div className='choice'>
        <input type="checkbox" name="popular" checked={formData.popular} onClick={(e)=>setFormData({...formData,popular:e.target.checked})}/>
        <p>Mark as Popular</p>
        </div>
        <div className='choice'>
        <input type="checkbox" name="latest" checked={formData.latest} onClick={(e)=>setFormData({...formData,latest:e.target.checked})}/>
        <p>Mark as Latest</p>
        </div>
      </div>
      <div className="submit">
        <button onClick={handleSubmit}>Upload To Database</button>
      </div> 
     
    </div>
    </div>
  )
}
