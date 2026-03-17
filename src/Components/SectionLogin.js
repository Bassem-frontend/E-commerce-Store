

import { motion} from "framer-motion";

function Login () {

return(

<div className="container mt-5 pt-5 so-crazy">

<motion.div className="row pt-4 align-items-start gap-5 justify-content-center"

initial = {{opacity:0 , y:80}}

whileInView={{opacity : 1 , y:0}}

 transition={{ duration: 0.6 ,delay:0.15  }}
  viewport={{once:true }}
>
  
<div className="col-lg-5 col-md-8 col-12">

<p className="register">Register</p>

  <div className="mb-3">

    <label  className="form-label">UserName</label>

    <div className="">

      <input type="text"  className="form-control"  placeholder="UserName"/>

   </div>   {/* mb-3 row" */}

  </div>   {/* col-sm-10  */}


  <div className="mb-3 ">

    <label  className="form-label">Email</label>

    <div className="">

      <input type="email" className="form-control "   placeholder="Email"/>

  </div>   {/* mb-3 row" */}

  </div>   {/* col-sm-10  */}




  <div className="mb-3">

    <label  className="form-label">Password</label>

    <div className="">

      <input type="password" className="form-control "  placeholder="Password"/>

  </div>   {/* mb-3 row" */}

  </div>   {/* col-sm-10  */}
  



  <div className="mb-3">

    <label  className="form-label">Confirm Password</label>

    <div className="">

      <input type="password" className="form-control "  placeholder="Confirm Password"/>

  </div>   {/* mb-3 row" */}

  </div>   {/* col-sm-10  */}
  
</div> {/* col-lg-6 col-md-6 col-12  */}  





<div className="col-lg-5 col-md-8 col-12">

<p className="Login">Login</p>

  <div className="mb-3">

    <label className="form-label">Email</label>

    <div className="">

      <input type="email" className="form-control "  placeholder="Email"/>

   </div>   {/* mb-3 row" */}

  </div>   {/* col-sm-10  */}


  <div className="mb-3 ">

    <label  className="form-label">Password</label>

    <div className="">

      <input type="password" className="form-control "   placeholder="Password"/>

  </div>   {/* mb-3 row" */}

  </div>   {/* col-sm-10  */}



</div> {/* col-lg-6 col-md-6 col-12  */} 

</motion.div >  {/*  row  */}  
     

</div>  // {/*  container  */}




)

}


export default Login