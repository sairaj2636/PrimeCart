import React from 'react'

import './signup.css'

import {useNavigate} from 'react-router-dom'

import { useState } from 'react';

import toast from 'react-hot-toast'

const Signup = () => {

  const navigate = useNavigate();

    const [spinner,setSpinner] = useState(false);

    const handleSignup = async(event)=>{
     event.preventDefault();
     
     const Username = event.target[0].value;
     const Email = event.target[1].value;
     const Password = event.target[2].value;

     if(Email.length === 0 && Password.length === 0 && Username.length === 0){
     toast.error("Please Enter Username,Email,Password  !");
     }else if(Username.length === 0){
     toast.error("Please Enter Username !");
     }else if(Email.length === 0){
     toast.error("Please Enter Email !");
     }else if(Password.length === 0){
     toast.error("Please Enter Password !");
     }

     if(Email && Password && Username){
      setSpinner(true);
     
      const res = await fetch('http://localhost:5001/user/signup',{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify({Username,Email,Password}),
     });

     const data = await res.json();

     if(data.error){
      setTimeout(()=>{
      toast.error(data.error);
      setSpinner(false);
      },1500);
     }else if(data.message){
      setTimeout(()=>{
      toast.success(data.message);
      setSpinner(false);
      event.target.reset();
      navigate('/user/login');
      },2000);
     }

     }
  
    }

  return (
    <div id='signup-main'>
       <div id="signup-main-box">
        <form onSubmit={handleSignup}>
            <h3>Sign up</h3>
            <br />
            {/* <small>Please Enter Username :</small>
            <br /> */}
            <input type="text" placeholder='Username' />
            <br />
            {/* <small>Please Enter Email :</small>
            <br /> */}
            <input type="text" placeholder='Email'/>
            <br />
            {/* <small>Please Enter Password :</small>
            <br /> */}
            <input type="text" placeholder='Password' />
            <br />
            <button type='submit'>Sign up{spinner && <div class="spinner-border text-light" style={{width:"15px",height:"15px",marginLeft:"5px"}} role="status">
  <span class="visually-hidden">Loading...</span>
</div>}</button>
            <br />
            <p>Already have an account ? <span onClick={()=>{navigate('/login')}}>Log-in here</span></p>
        </form>
       </div>
    </div>
  )
}

export default Signup
