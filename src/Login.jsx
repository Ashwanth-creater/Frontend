import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Login() {
  const nav=useNavigate();
  const [inputs,setInputs]=useState({username:"",email:""});
  const change = (e) =>{
     const name=e.target.name;
     const value=e.target.value;
     setInputs((inputs)=>({...inputs,[name]:value}));
     
  }
  const handleSubmit = async()=>{

    const allUsers= await axios.get("http://localhost:8080/api/users/");
    const exists=allUsers.data.some((user)=>user.email==inputs.email);

    if(exists){
       alert("Successfully Logged In");
       nav('/Dashboard');
       return;
    }
    else{
      alert("Please sign up");
    }
  
   
  }

  return (
    <div>
      Username :<input type='text' name='username' value={inputs.username} onChange={change}></input>
      Email :<input type='email' name='email' value={inputs.email} onChange={change}></input>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login
