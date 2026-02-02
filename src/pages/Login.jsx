import { useState } from 'react';
import './Login.css'
import {useNavigate} from 'react-router-dom'

import toast from 'react-hot-toast'

const Login = () => {

    const navigate = useNavigate();

    const [spinner,setSpinner] = useState(false);

    const handleLogin = async(event)=>{
     event.preventDefault();

     const Email = event.target[0].value;
     const Password = event.target[1].value;

     if(Email.length === 0 && Password.length === 0){
     toast.error("Please Enter Email & Password !");
     }else if(Email.length === 0){
     toast.error("Please Enter Email !");
     }else if(Password.length === 0){
     toast.error("Please Enter Password !");
     }

     if(Email && Password){
      setSpinner(true);
     
      const res = await fetch('http://localhost:5001/user/login',{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify({Email,Password}),
     });

     const data = await res.json();
    
     if(data.error){
      setTimeout(()=>{
      toast.error(data.error);
      setSpinner(false);
      },1500)
     }else if(data.message){
       setTimeout(()=>{
      toast.success(data.message);
      setSpinner(false);
      sessionStorage.setItem("Token",data.token);
      sessionStorage.setItem("countNumber",JSON.stringify(0));
      event.target.reset();
      navigate('/');
      },2000)
     }

     }
  
    }

  return (
    <div id='login-main'>
       <div id="login-main-box">
        <form onSubmit={handleLogin}>
            <h3>Log in</h3>
            <br /> 
            <input type="text" placeholder='Email'/>
            <br />
            <input type="text" placeholder='Password' />
            <br />
            <button type='submit'>Log in {spinner && <div class="spinner-border text-light" style={{width:"15px",height:"15px",marginLeft:"5px"}} role="status">
  <span class="visually-hidden">Loading...</span>
</div>}</button>
            <br />
            <p>Not a member ? <span onClick={()=>{navigate('/signup')}}>Sign-up here</span></p>
        </form>
       </div>
    </div>
  )
}

export default Login
