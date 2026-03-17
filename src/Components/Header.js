
import { faCartPlus } from "@fortawesome/free-solid-svg-icons"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons"

import { useState } from "react"

import { NavLink } from "react-router-dom"

import { useSelector } from "react-redux"

function Header (){

const ProductCarts = useSelector(state=>state.cartReducer.carts)

const count = ProductCarts.length

const [isOpen , setisOpen] = useState(false)

return(

<nav className="navbar navbar-expand-lg fixed-top">

  <div className="container-fluid">

      <img src="/Images/logo.png" alt="" width="40" height="32" className="d-inline-block align-text-top me-1 ms-1"/>


    <a className="navbar-brand pt-2" href="#"> Shop Clothes </a>


  <NavLink to="/cart" className="icons ms-auto me-5 d-block d-lg-none mt-1 pt-1">

<FontAwesomeIcon icon={faCartPlus} />

   <span className="above">{count}</span>

    </NavLink> 

    <button className={`navbar-toggler ${isOpen ? "open" : ""}`} type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation" 
    
 onClick={()=> setisOpen(!isOpen)}>

   
   <FontAwesomeIcon icon={isOpen? faXmark  : faBars} />

    </button>

  

    <div className="collapse navbar-collapse justify-content-center me-5 ms-lg-3" id="navbarNav">

      <ul className="navbar-nav me-5 pe-5 ms-lg-0 ms-2">

        <li className="nav-item">

          <NavLink to="/home" className="nav-link" aria-current="page" href="#">Home</NavLink>

        </li>

        <li className="nav-item">

          <NavLink to="/men" className="nav-link" aria-current="page" href="#">Men</NavLink>

        </li>

        <li className="nav-item">

          <NavLink to="/women" className="nav-link " aria-current="page" href="#">Women</NavLink>

        </li>

  <li className="nav-item">

          <NavLink to="/kids" className="nav-link" aria-current="page" href="#">Kids</NavLink>

        </li>


        <li className="nav-item">

          <NavLink to="/login" className="nav-link" aria-current="page" href="#">Login</NavLink>

        </li>


      </ul>

 <NavLink to="/cart" className="icons d-lg-block d-none mt-1 me-4">

<FontAwesomeIcon icon={faCartPlus} />

   <span className="above">{count}</span>
   
 </NavLink> {/* d-lg-block d-none */}

 </div> {/* collapse navbar-collapse */}

</div> {/* container-fluid */}
    
 </nav> //{/* nav */}

)


}


export default Header
