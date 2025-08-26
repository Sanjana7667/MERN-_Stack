import { Link } from 'react-router-dom';
import Logo from '../../assets/images/Logo.png';
import CountryDropDown from '../CountryDropDown';
import Navigations from './Navigations';
import Button from '@mui/material/Button';
import { FaSearch } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import React, {useState, useContext} from 'react';
import { useNavigate } from "react-router-dom";
import {MyContext} from '../../App';
import Dashboard from '../../Pages/Dashboard';
const Header=()=>{
    const navigate = useNavigate();
    const context=useContext(MyContext);
    return(
        <>
       <div className="headerWrapper">
            <div className="top-strip bg-purple">
                <div className="container">
                   <p className="mb-0 mt-0 text-center">Orders will be delivered within <b>2</b> days</p>
                </div>
            </div>   
            <header className="header">
                <div className="container">
                   <div className="row">
                       <div className="logoWrapper d-flex align-items-center col-sm-2">
                        <Link to={'/'}><img src={Logo} alt='Logo'/></Link>
                       </div>
                    < div className="col-sm-10 d-flex align-items-center part2">
                       {
                        context.countryList.length!=0 && <CountryDropDown/>
                       }
                       
                       <div className="headerSearch">
                        <input type='text' placeholder='Search for products..'/>
                        <Button><FaSearch/></Button>
                       </div>
                      <div className="part3 d-flex align-items-center">
                        {
                           context.isLogin!==true? <a href="/signIn"><Button className="btn-lg btn-big signinbtn text-light">Sign In</Button></a> :   <Button className="circle"><FaUserCircle /></Button>
                        }
                        <Button onClick={() => navigate("/dashboard")}>
                         View Dashboard
                        </Button>
                        <div className="cartTab d-flex align-items-center">
                            <span className='price'>$3.29</span>
                            <div className="position-relative">
                            <Button className="circle"><RiShoppingBag4Fill /></Button>
                            <span className="count d-flex align-items-center justify-content-center">1</span>
                            </div>
                        </div>
                      </div>
                    </div>
                   </div>
               </div>
            </header>
            <Navigations/>
        </div>
       </>
    )
}

export default Header;