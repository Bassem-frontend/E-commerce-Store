


import { useSelector } from "react-redux"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons"

import { motion} from "framer-motion";

import { Link } from "react-router-dom";




function SectionWomen(){

const category = "women"

const{products} = useSelector(state=>state.items)

const onlyMen = products.filter((item)=> item.category === category)

const isLarge = window.innerWidth >=922

return(

<div className="container so-nice mt-5 pt-5">
  
<motion.div

  className="row  align-items-center justify-content-center"
>

<motion.div className="background-image mb-5"

initial = {{opacity:0 , y:80}}

whileInView={{opacity : 1 , y:0}}

 transition={{ duration: 0.6 ,delay:0.15  }}
  viewport={{once:true }}

>

 <img src="/Images/pic55.png" className="image-man"/>

</motion.div>

{
  onlyMen.map((item , index)=>(

<motion.div
 
  className="col-lg-3 col-md-6 col-10 mb-5 product-card"
   
  key={item.id}

 initial={{opacity:0 , y:80}}

 whileInView={{opacity:1 , y:0}}
 
transition={{ 
  duration: 0.7,

delay: isLarge
  ? index >= onlyMen.length - 2
      ? 0        // خلي بالك آخر كارتين سريعين
      : index * 0.29
  : 0
}}

 viewport={{once:true , amount:0.2}}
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
 



</motion.div>

</div>

)

}

export default SectionWomen