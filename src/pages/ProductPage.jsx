import './ProductPage.css'

import Navbar from '../components/Navbar'
import SpecsBoxes from '../components/SpecsBoxes';
import ProductCardNew from '../components/ProductCardNew';
import Footer from '../components/Footer';

import { MdOutlineShoppingCart } from "react-icons/md";
import { IoMdFlash } from "react-icons/io";
import { IoMdStar } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";
import { useEffect } from 'react';
import { useState } from 'react';

import {useParams} from 'react-router-dom'
import {useNavigate} from 'react-router-dom'

import toast from 'react-hot-toast';

const ProductPage = () => {

   const navigate = useNavigate();

   const [Token,setToken] = useState(sessionStorage.getItem("Token"));
   const [spinner,setSpinner] = useState(false);
   const [count,setCount] = useState(JSON.parse(sessionStorage.getItem("countNumber")));
    
   useEffect(() => {
   window.scrollTo(0, 0);
   }, []);
    
   
    const [singleProduct,setSingleProduct] = useState([]);
    const {id} =  useParams();

    useEffect(()=>{
    const fetchData = async()=>{
    const res = await fetch(`http://localhost:5001/single-product/${id}`,{
      method:"GET",
      headers:{
        "Content-Type":"application/json",
      }
    });

    const data = await res.json();
    setSingleProduct(data.Product);

    }
    fetchData();
    },[id])


    const [similarProducts,setSimilarProducts] = useState([]);
    const similarExcludded = similarProducts.filter((product)=>{
    return singleProduct._id !== product._id 
    });
 

    useEffect(()=>{

      if(!singleProduct.Category) return ;

     const fetchData = async()=>{
      const res = await fetch('http://localhost:5001/similar-products',{
      method:"GET",
      headers:{
        "Content-Type":"application/json",
        Type:singleProduct.Category,
      },
      });

      const data = await res.json();
      setSimilarProducts(data.Products);
      
    }
    fetchData();
    },[singleProduct.Category]);
    

    const handleBuyNowBtn = ()=>{
    toast.loading("Please Wait...");
    setTimeout(()=>{
      navigate('/product/cart');
     toast.dismiss();
    },1500)
    }


    const handleAddToCartBtn = async() =>{
      setSpinner(false);
      setCount(false);
    if(!Token){
     return toast.error("Login first!");
    }
    
    const res = await fetch('http://localhost:5001/product/addToCart',{
     method:"POST",
     headers:{
      Authorization:`Bearer ${Token}`,
      product_id:singleProduct._id,
     },
    });

    const data = await res.json();
    if(data.errorMessage){
     toast.error("Please Login Again!");
     sessionStorage.removeItem("Token");
    }else if(data.message){
      setSpinner(true);
     setTimeout(()=>{
     setSpinner(false);
     const num = count + 1;
     sessionStorage.setItem("countNumber",JSON.stringify(num));
     toast.success(data.message);
     },2000);
    }
    }

      

  return (
    <div id='product-page-main'>
      <Navbar added={count} />
      <div id="product-page-mainBox">
        <div id="mainBox1">
            <div id="inner-imgBox">
             <div id="imgBigBox">
                <img src={`http://localhost:5001${singleProduct.ProductImageURL}`} alt="image" />
            </div>
            </div>
            <div id="buttons">
             <div id="btn1" onClick={handleAddToCartBtn}>
                <h5>Add To Cart {spinner ? <div class="spinner-border text-light" style={{width:"15px",height:"15px",marginLeft:"5px"}} role="status">
  <span class="visually-hidden">Loading...</span>
</div> : <MdOutlineShoppingCart />}</h5>
             </div>
             <div id="btn2" onClick={handleBuyNowBtn}>
                <h5>Buy Now <IoMdFlash /></h5>
             </div>
            </div>  
        </div>
        <div id="mainBox2">
            <h3 id='brandName'>{singleProduct.BrandName}</h3>
            <h5 id='productName'>{singleProduct.ProductName}</h5>
            <div id="rating">{singleProduct.Ratings}
                <div><IoMdStar /></div>
            </div>
            <p>{singleProduct.Reviews}</p>  
            <h2>{`₹${singleProduct?.Prize &&
             Number(singleProduct.Prize).toLocaleString('en-IN')}`}</h2>
            <p id='deliveryDate'>{`Delivery Expected By ${singleProduct.DeliveryDate}`}</p>
            <p id='replacement'>{singleProduct.Replacement}</p>
            <h6>Description:</h6><p>{singleProduct.Description}</p>
            <div id="specs">
            <div id="specs-header"><h4>Details</h4></div>
            <div id="generalBox">
             {singleProduct.Specifications?.map((pairs)=>{
              return <SpecsBoxes  key={pairs._id} Dkey={pairs.key} Dvalue={pairs.value} />
             })}
            </div>
            </div>
        </div>
      </div>


      <div id="suggested">
        <div id="inner-similar">
          <h4>Similar Products {<FaArrowRight />}</h4>
          <div className="ContentComp">
            <div className="row">
             {similarExcludded.map((product,index)=>{ return <ProductCardNew key={index} OneProduct={product} />})}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default ProductPage
