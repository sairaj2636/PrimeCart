import './Home.css'

import Navbar from '../components/Navbar';
import ProductCardHome from '../components/ProductCardHome';
import Footer from '../components/Footer'

import { FaArrowRight } from "react-icons/fa";
import { useEffect, useState } from 'react';

const Home = () => {

   const onlyFiveProducts = [
    {
      id:101,
      Bestseller:"Yes",
    },
    {
      id:102,
      Bestseller:"Yes",
    }
    ,
    {
      id:103,
      Bestseller:"Yes",
    },
    {
      id:104,
      Bestseller:"Yes",
    },
    {
      id:105,
      Bestseller:"Yes",
    },
  ];

  const [electronics,setElectronics] = useState([]);
  const [furnitures,setFurnitures] = useState([]);
  const [clothes,setClothes] = useState([]);
  const [highDiscounts,setHighDiscounts] = useState([]);
  const [bestseller,setBestseller] = useState([]);

  useEffect(()=>{
   const fetchData = async()=>{
   const res = await fetch('http://localhost:5001/all-products',{
    method:"GET",
    headers:{
      "Content-Type":"application/json",
    }
   });
   const data = await res.json();
   setElectronics(data.electronics);
   setFurnitures(data.furnitures);
   setClothes(data.clothes);
   setHighDiscounts(data.highDiscount);
   setBestseller(data.bestseller);
   }
   fetchData();
  },[])

  return (
    <>
      <div id="home-main">
        <Navbar />
        <div id="home-top-deals">
          <div id="inner-top-deals">
            <h4>Top deals with high discounts {<FaArrowRight />}</h4>
          <div id="ContentComp">
            <div className="row">
              {highDiscounts.map((product)=>{ return  <ProductCardHome key={product.id} singleProduct={product}/>})}
            </div>
            </div>
          </div>
        </div>
        <div id="home-bestseller">
          <div id="inner-bestseller">
            <h4>Bestseller products {<FaArrowRight />}</h4>
            <div id="ContentComp">
            <div className="row">
              {bestseller.map((product)=>{ return  <ProductCardHome key={product.id} singleProduct={product}/>})}
            </div>
            </div>
            </div>
        </div>
        <div id="home-fashion">
          <div id="inner-fashion">
             <h4> Fashion's top deals {<FaArrowRight />}</h4>
             <div id="ContentComp">
            <div className="row">
              {clothes.map((product)=>{ return  <ProductCardHome key={product.id} singleProduct={product}/>})}
            </div>
            </div>
            </div>
        </div>
        <div id="home-electronics">
          <div id="inner-electronics">
             <h4>Electronics top deals {<FaArrowRight />}</h4>
             <div id="ContentComp">
            <div className="row">
              {electronics.map((product)=>{ return  <ProductCardHome key={product.id} singleProduct={product}/>})}
            </div>
            </div>
          </div>
        </div>
        <div id="home-furniture">
          <div id="inner-furniture">
             <h4>Furniture top deals {<FaArrowRight />}</h4>
             <div id="ContentComp">
            <div className="row">
              {furnitures.map((product)=>{ return  <ProductCardHome key={product.id} singleProduct={product}/>})}
            </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default Home;
