import React, { useContext, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png';
import searchIcon from '../../assets/search_icon.png';
import basketIcon from '../../assets/basket_icon.png';
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';




const Navbar = ({setShowLogin}) => {
const [menu,setMenu]=useState("home");

const {getTotalCartAmount}=useContext(StoreContext)

    return (


  <div className="navbar">


   <Link to='/'>  <img src={logo} alt="Logo" className="logo" /></Link>
<ul className="nav-links">
    <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</Link>
    <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
    <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile App</a>
    <a  href='#footer' onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>Contact Us</a>
</ul>
<div className="nav-icons">   
<img src={searchIcon} alt="Search" className="icon" />
<div className='basket-icon'>       
<Link to='/cart'><img src={basketIcon} alt="Basket" className="icon" /></Link>

<div className={getTotalCartAmount()===0?"":"dot"}></div>
</div>

<button  onClick={()=>setShowLogin(true)} className='Sign-Up-button'>Sign In</button>
</div>

    </div>
  )
}

export default Navbar
