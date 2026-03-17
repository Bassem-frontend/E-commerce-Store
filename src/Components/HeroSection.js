import { motion } from "framer-motion"


function HeroSection(){

return(

<>

<motion.div

initial = {{opacity:0 , y:0}}

whileInView={{opacity : 1 , y:0}}

 transition={{ duration: 0.8  , ease:"easeInOut" }}
>



  <div className="carousel-inner">

    <div className="carousel-item active position-relative">

  <motion.img
            src="/Images/pic17.jpg"
            alt="Hero"
            className="d-block w-100"
            initial={{ scale: 1.1  }}
            animate={{ scale: 1  }}
            transition={{duration: 0.8, delay: 0.3  }}
          />
       <div className="overlay"></div>
 
        <motion.div
            className="deatiles mt-lg-0 pt-lg-0 mt-md-0 pt-md-0 mt-5"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >

       <h2 className="title mt-lg-0 pt-lg-0 mt-md-0 pt-md-0 mt-3"> welcome to our stores <span className="animation">👋</span></h2>

      <p className="mt-0">Premium clothing, modern designs, and unbeatable comfort — all in one place.</p>
     
    <span className="texts-styles">discover your style <span className="animation so">👇</span>and get start shop now</span>
        
   
      
 </motion.div>  {/* deatiles */}

 </div>  {/* carousel-item active  */}

  </div>  {/* carousel-inner */}

</motion.div>

</>

)



}




export default HeroSection