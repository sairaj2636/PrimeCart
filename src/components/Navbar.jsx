import { useState } from 'react';
import styles from './Navbar.module.css'

import { BsPersonCircle } from "react-icons/bs";
import { FaCartShopping } from "react-icons/fa6";


import {useNavigate} from 'react-router-dom'
import { useEffect } from 'react';

const Navbar = ({added}) => {

  const navigate = useNavigate();

  const [Token,setToken] = useState(sessionStorage.getItem("Token"));

  const [num,setNum] = useState(JSON.parse(sessionStorage.getItem("countNumber")));

  //  const [num,setNum] = useState(0);

  // useEffect(()=>{
  //  const fetchData = async()=>{
  //  const res = await fetch('http://localhost:5001/product/cart/count',{
  //   method:"GET",
  //   headers:{
  //     Authorization:`Bearer ${Token}`
  //   }
  //  });
   
  //  const data = res.json();
  //  console.log(data.number);
  //  setNum(data.number);

  //  }
  //  fetchData();
  // },[added])
  
  return (
    <>
      <div id={styles.nav}>
      <div id={styles.main}>
        <h1>PrimeCart</h1>
       <div id={styles.searchBar}>
        <input type="text" placeholder='Search for products,brands and more' />
       </div>
       <div id={styles.pages2}>
        {!Token ? <div id={styles.part1} onClick={()=>{navigate('/login')}}><h4>Login</h4></div> :
        <div id={styles.part1}><h4>Profile</h4></div>}
        {!Token ? <div id={styles.part2} onClick={()=>{navigate('/login')}}><BsPersonCircle /></div> :
         <div id={styles.part2}><BsPersonCircle /></div>}
        <div id={styles.part3} onClick={()=>{navigate('/product/cart')}}><h4>Cart</h4></div>
        <div id={styles.part4} onClick={()=>{navigate('/product/cart')}}><FaCartShopping /></div>
        <div id={styles.part5} onClick={()=>{navigate('/product/cart')}}>{Token &&<div id={styles.inner}>{num}</div>}</div>
       </div>
      </div>
      <div id={styles.category}>
        <h4>Electronics & Appliances</h4> 
        <h4>Fashion</h4>
        <h4>Home & Furniture</h4>
        <h4>Beauty, Health & Personal Care</h4>
        <h4>Toys, Baby & Kids</h4>
        <h4>Sports & Fitness</h4>
        <h4>Automotive</h4>
        <h4>Pet Supplies</h4>
        <h4>Grocery & Essentials</h4>
        <h4>Entertainment</h4>
      </div>
      </div>
    </>
  )
}

export default Navbar;

