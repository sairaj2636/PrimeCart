import { useState } from 'react';
import './AdminAddProduct.css'

const AdminAddProduct = () => {

    const [specifications, setSpecifications] = useState([]);


    const handleSpecs = (event) => {
     event.preventDefault();

     const specsKey = event.target[0].value;
     const specsValue = event.target[1].value;
    
     const newObj = {
        key:specsKey,
        value:specsValue,
     }

     setSpecifications(prev => [...prev, newObj]);
      
     event.target.reset();
    }



    const handleAddProduct = async(event) => {
    event.preventDefault();
        const file = event.target[0].files[0];
        const productName = event.target[1].value;
        const brand = event.target[2].value;
        const productCategory = event.target[3].value;
        const genderPrference = event.target[4].value;
        const ratings = event.target[5].value;
        const reviews = event.target[6].value;
        const prize = event.target[7].value;
        const deliveryDate = event.target[8].value;
        const replacement = event.target[9].value;
        const discount = event.target[10].value;
        const description = event.target[11].value;


        const formData = new FormData();
        formData.append("ProductImageURL",file);
        formData.append("ProductName",productName);
        formData.append("BrandName",brand);
        formData.append("Category",productCategory);
        formData.append("GenderPreference",genderPrference);
        formData.append("Ratings",ratings);
        formData.append("Reviews",reviews);
        formData.append("Prize",prize);
        formData.append("DeliveryDate",deliveryDate);
        formData.append("Replacement",replacement);
        formData.append("Description",description);
        formData.append("Discount",discount);
        formData.append("Specifications",JSON.stringify(specifications));


        event.target.reset();
        
        const res = await fetch("http://localhost:5001/product",{
          method:"POST",
          body:formData,
        });

        const data = await res.json();
        console.log(data);

        setSpecifications([]);

    }

  return (
    <>
     <div id="admin-main">
        <div id="admin-main-box1">
            <h4>Admin Pannel (Add Product)</h4>
            <form onSubmit={handleAddProduct}>
              <input type="file" />
              <input type="text" placeholder='Product name'/>
              <input type="text" placeholder='Brand'/>
              <input type="text" placeholder='Product category'/>
              <input type="text" placeholder='Gender preference' />
              <input type="text" placeholder='Rating' />
              <input type="text" placeholder='Reviews' />
              <input type="text" placeholder='Prize' />
              <input type="text" placeholder='Delivery date' />
              <input type="text" placeholder='Replacement' />
              <input type="text" placeholder='Discount' />
              <textarea placeholder='Description'></textarea>
              <button type='submit'>Add Product</button>
            </form>
        </div>
        
        <div id="admin-main-box2">
          <h4>Add Specifications</h4>
          <form onSubmit={handleSpecs}>
          <input type="text" placeholder='Enter specification' />
          <input type="text" placeholder='About specification' />
          <button type='submit'>Add</button>
          </form>
        </div>

     </div>
    </>
  )
}

export default AdminAddProduct
