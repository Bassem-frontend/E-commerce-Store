import { Fragment, useEffect } from "react"

import { useDispatch, useSelector } from "react-redux"


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons"

import { motion} from "framer-motion";

import { Link } from "react-router-dom";


function ShowProducts (){

const {products} = useSelector(state=>state.items)

const category = ["men" , "women" , "kids"]

const someProducts = category.map(cat=>

products.filter(eachCategory=> eachCategory.category === cat).slice(0,2)

)


const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5
    }
  }
}

const cardVariants = {
  
  hidden: { opacity: 0, y: 80 },

  visible: { opacity: 1, y: 0 }
}


const isMobile = window.innerWidth < 576;



return(


<div className="container mt-5 big-partent">

<motion.div

  className="row align-items-center justify-content-center"

  variants={containerVariants}

  initial="hidden"

  whileInView="visible"

  viewport={{ once: true , amount: 0.3}}
>
  
<motion.h2 className="text-center text-light mb-4 fs-3" 

initial={{opacity : 0 , y:80}}

whileInView={{opacity:1 , y:0}}

viewport={{once:true , amount:0.2}}


  transition={{  duration: 0.5 }}

>Top Best Products</motion.h2>


{
  someProducts.map((eachProducts , index)=>(
<Fragment key={index}>

   {
    eachProducts.map(item=>(

  
      
<motion.div

  className="col-lg-3 col-md-6 col-10 mb-5 product-card"

  key={item.id}

  variants={!isMobile ? cardVariants : undefined}

  initial= {isMobile? {opacity:0 , y:80} :undefined}

  viewport={{once:true , amount:0.4}} 
  
  whileInView={isMobile?{opacity:1 , y:0} : undefined}

  transition={{ duration: 0.7 }}
>

<Link className="link-so" to={`/product/${item.id}`}> 

       <div className="image-wrapper mb-3">

      <img src={item.image} className="  product-img" />

    </div> 
     
     <div className="info">

     <h4 className="title">{item.title}</h4>  

     <span className="price">${item.price}</span>
     
     <span>category : {item.category}</span>

    <div className="icons mt-2">

<FontAwesomeIcon icon={faStar} />

  <FontAwesomeIcon icon={faStar} />

  <FontAwesomeIcon icon={faStar} />

  <FontAwesomeIcon icon={faStarHalfStroke} />

    </div> {/* icons */}


     </div> {/* info */}

    </Link> 
       

    
</motion.div> //{/* col-lg-4 col-md-6 col-12  */}

    ))
   }

</Fragment>



// eachProducts دي مصفوفة هو سعملي مصفوفة طبعلي فية منتجين من كل سيكشن سواء سيكشن هدوم راجل او هدوم ست او هدوم اطفال كل واحد محطوط داخل مصفوفة في اوبجيكت زاي كدة بظبط بص تحتيك طيب عايزين نوصلهم هنوصلهم كل واحدة محطوطة مصفوفة في اوبجيكت هنوصلهم ازاي نوصلهم عن طريق انديكس بتاع مصفوفة 

//  [
//   [منتج1, منتج2],   // men
//   [منتج1, منتج2],   // women
//   [منتج1, منتج2]    // kids
// ]

// eachProducts بعد ما وصلت لكل انديكس عن طريق ايتش بروديكتيس بجي بعدها بريندر على منتجات اللى جواها اللى هو اوبجكيت واعمل ماب عليها 

// eachProducts دي بتمثل منتجات داخل مصفوفة فقط يعني لو عايز تجيت منتجات في اوبجكيت جواها بتجيبها من عن طريق دي

// index دي بتمثل رقم مصفوفة انديكس بتاعها كام فقط من غير انديكس منتج يبقي تايه مش هيعرف يعرضلك منتجات لازم تحددلوة انديكس منتج عايز تعرضة بظبط


// </Fragment> دي احنا كتبنها عشان خاطر نديلها مفتاح الانديكس عشان يعرف يوصل للمصفوفة بتاع ايتش بروديكتس نعرف مفتاح انديكس رقم كام زاي ما انت عارف من غيرها مش هنعرف نوصل للمنتج في مصفوفة كام و ريأكت حساس اوي للتفاصيل زاي دي احنا بس كتبنها عشان نديلها رقم انديكس بتاع مصفوفة وتوصل لكل منتج فيهم 

//  </Fragment>  <> </>  هي اختصار ولازم تعملوة استدعاء فوق استيراد يعني لكن الاختصار دة ممكن متعملوش استدعاء عادي  


))  
 
}




</motion.div> {/* row */}

 </div> //{/* container*/}

)



}


export default ShowProducts