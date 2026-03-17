
import { useDispatch, useSelector } from "react-redux"

import{useParams} from"react-router-dom"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { faCartPlus, faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons"

import { motion } from "framer-motion"

import { toast } from "react-toastify";


import { additem } from "../Redux/ActionReducers";

function ProductDetaills(){

// عشان نجيب تفاصيل منتج محتاجين خطوتين 

// 1- نجيب الأيدي بتاع يو ار ال اللى هو الايدي بتاع لينك 

// 2- بعدها نقارن الايدي يورال بالايدي بتاع المنتج بتاع بروديكتس متخزن في ريديكس وبعد كدة نعرضة هنا


const {id} = useParams()

// useParams() خلي بالك خاصية دي بترجع اوبجكيت ايا كان بقي داخل اوبجيكت ايدي او قيمة واحدة فقط دي وظيفتها كدة بترجع اوبجيكت فلازم تعرف متغير عندك على ان هو اوبجكيت

// <Route path='/product/:id' element={<></>} />

// فوق في لينك عندك انا كاتب ايدي بالاسمول لازم اكتب نفس كلمة بالحرف في متغير داخل اوبجكيت لما اجي استخدم يوس بارميرس

//  ملحوظة مهمة جدا دايما الأيدي اللى راجع من لينك بيكون مابين علامتين تنصيص "" مش رقم فلازم تحولة لرقم 

const{products} = useSelector(state=>state.items)

const dispatch = useDispatch()

const eachProduct = products.find(item=>item.id === Number(id))


if(!eachProduct) return <h2 className="mt-5 pt-5 text-center text-light">Product Not Found</h2>



const handleClick = ()=>{

dispatch(additem(eachProduct))

toast.success(`${eachProduct.title} Product Has Added To Cart`, {

  className:"mt-5 bro "
})

}


  return (
<div className="container product-details mt-5 pt-5 ">

  <motion.div className="row align-items-center justify-content-center pt-3"

    initial={{ opacity: 0, y: 80 }}

    whileInView={{ opacity: 1, y: 0 }}

    viewport={{ once: true , amount:0.3}}
    
    transition={{ duration: 0.7 }}
  >

   <div className="col-lg-4 col-md-6 col-12 product-image mb-3">

  <div className="thumbnail-container">
    
    <img src={eachProduct.image} className="thumbnail-img mt-3" />
    
    <img src={eachProduct.image} className="thumbnail-img" />
    
    <img src={eachProduct.image} className="thumbnail-img" />
     
    <img src={eachProduct.image} className="thumbnail-img" />

  </div>  {/* thumbnail-container */}



 <img src={eachProduct.image} className="product-main-img mt-3" />
 

</div>  {/* col-12 product-image */}


    <div className="col-lg-6 col-md-6 col-12 product-info">

      <h2 className="product-title mb-2">{eachProduct.title}</h2>

      <span className="product-description mb-2">

        {eachProduct.description}

      </span>

      <h4 className="product-price mb-2">

        ${eachProduct.price}

  <span className="old-price p-2">
    
    ${(eachProduct.price * 1.3).toFixed(2)}

  </span>

      </h4>

      <p className="product-category mb-2">

        Category: {eachProduct.category}

      </p>

      <div className="product-icons mb-1">

        <FontAwesomeIcon icon={faStar} />

        <FontAwesomeIcon icon={faStar} />

        <FontAwesomeIcon icon={faStar} />

        <FontAwesomeIcon icon={faStarHalfStroke} />

      </div>  {/* product-icons */}
      
<div className="size-options">

  <span className="size-box" tabIndex={1}>S</span>

  <span className="size-box" tabIndex={1}>M</span>

  <span className="size-box" tabIndex={1}>L</span>

</div> {/* size-options */}


   <button className="btns" onClick={()=> handleClick(eachProduct)}> Add To Cart <FontAwesomeIcon icon={faCartPlus} /> </button>



    </div>  {/* product-info */}
 
  </motion.div>  {/* row align-items-center */}

</div>  //{/* container product-details */}

)

}



export default ProductDetaills