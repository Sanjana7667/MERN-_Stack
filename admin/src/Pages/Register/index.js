import Logo from '../../assets/images/dslogo.png';
import {MyContext} from '../../App';
import { useContext,useEffect, useState } from 'react';
import { RiLockPasswordFill } from "react-icons/ri";
import { IoMdMail } from "react-icons/io";
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';
const Register=()=>{
    const [isShowPassword,setisShowPassword]=useState(false);
    const context=useContext(MyContext)
    useEffect(()=>{
        context.setIsHideSidebarAndHeader(true);
    },[]);
    return(
    <section className="loginSection">
        <div className="loginBox">
            <div className="logo text-center">
               <img src={Logo} width="60px"/>
               <h5 className="font-weight-bold mt-3 pb-0">Sign Up</h5>
            
            <div className="wrapper mt-3 card border p-4">
                <form>
                <div className="form-group mb-3 position-relative">
                        <span className="icon"><FaUserCircle/></span>
                        <input type='text' className='form-control' placeholder="Enter Full Name..."/>
                    </div>
                    <div className="form-group mb-3 position-relative">
                        <span className="icon"><IoMdMail/></span>
                        <input type='text' className='form-control' placeholder="Enter Email..."/>
                    </div>
                    <div className="form-group mb-3 position-relative">
                        <span className="icon"><RiLockPasswordFill /></span>
                        <input type="password" className='form-control' placeholder="Enter Password..."/>
                    
                    </div>
                    <div className="form-group mb-2 position-relative">
                        <span className="icon"><RiLockPasswordFill /></span>
                        <input type="password" className='form-control' placeholder="Confirm Password..."/>
                    </div>
                    <div className="form-group pb-0 mb-1">
                        <Button className="bg-purple text-white btn-lg w-100">Sign Up</Button>
                    </div>
                    <div className="form-group pb-1 mb-0">
                         <span className="text-center">Already have an account? <Link to={"/login"} className="text-primary">Sign In</Link></span>
                         
                     </div>
                     <Link to="/"><span className="text-center text-primary pt-0 pb-2">Go To Home</span></Link>
                </form>
            </div>
            </div>
        </div>
    </section>
    )
}
export default Register;