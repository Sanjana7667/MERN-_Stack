import Logo from '../../assets/images/dslogo.png';
import {MyContext} from '../../App';
import { useContext,useEffect, useState } from 'react';
import { RiLockPasswordFill } from "react-icons/ri";
import { IoMdMail } from "react-icons/io";
import { IoEye } from "react-icons/io5";
import { IoMdEyeOff } from "react-icons/io";
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
const Login=()=>{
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
               <h5 className="font-weight-bold mt-3 pb-0">Login to Reactiva</h5>
            
            <div className="wrapper mt-3 card border p-4">
                <form>
                    <div className="form-group mb-3 position-relative">
                        <span className="icon"><IoMdMail/></span>
                        <input type='text' className='form-control' placeholder="Enter your Email..."/>
                    </div>
                    <div className="form-group mb-3 position-relative">
                        <span className="icon"><RiLockPasswordFill /></span>
                        <input type={`${isShowPassword===true? 'text' : 'password'}`} className='form-control' placeholder="Enter your Password..."/>
                        <span className="toggleShowPassword" onClick={()=>setisShowPassword(!isShowPassword)}>
                            {
                                isShowPassword===true? <IoEye/> : <IoMdEyeOff/>
                            }
                        </span>
                    </div>
                    <div className="form-group">
                        <Button className="bg-purple text-white btn-lg w-100">Sign In</Button>
                    </div>
                    <div className="form-group">
                        <Link to={'/forgot-password'} className="link">Forgot Password?</Link>
                        <div className="d-flex align-items-center justify-content-center or pt-3">
                           <span className="line"></span>
                           <span className="txt pl-2 pr-2">Or</span>
                           <span className="line"></span>
                        </div>
                        <Link to="/"><h6 className="pt-2 pb-2">Continue with <img src="https://pngimg.com/uploads/google/google_PNG19635.png" width={30} height={30}></img></h6></Link>
                         <span className="text-center">Don't have an account? <Link to={"/register"} className="text-primary"> Register</Link></span>
                     </div>
                    
                </form>
            </div>
            </div>
        </div>
    </section>
    )
}
export default Login;