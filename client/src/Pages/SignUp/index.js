import {useContext,useEffect} from "react";
import { MyContext } from "../../App";
import Logo from '../../assets/images/Logo.png';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FaFacebookF } from "react-icons/fa";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa6";
import Googlelogo from '../../assets/images/googlelogo.png'
const SignUp=()=>{
    const context=useContext(MyContext);
    useEffect(()=>{
        context.setisHeaderFooterShow(false);
    },[]);
    return(
        <section className="section signUpPage">
           <div className="container">
            <div className="box card p-3 shadow border-0 signincard">
              <div className="text-center">
                 <img src={Logo} width={200} height={100}/>
              </div>
              <form>
              <h3 className="mb-2">Sign Up</h3>
              <div className="row">
                <div className="col-md-6">
                <div className="form-group">
                <TextField label="Full Name" type="text" required variant="standard" className="w-100" />
                </div>
                </div>
                <div className="col-md-6">
                <div className="form-group">
                <TextField id="standard-basic" label="Phone" type="text" required variant="standard" className="w-100" />
                </div>
                </div>
              </div>
                <div className="form-group">
                <TextField id="standard-basic" label="Email" type="email" required variant="standard" className="w-100" />
                </div>
                <div className="form-group">
                <TextField id="standard-basic" label="Password" type="password" required variant="standard" className="w-100" />
                </div>
                <a className="border-effect cursor">Forgot Password?</a>
                <div className="addtocart w-100">
                <Button className="btn-lg btn-big text-light w-100">Sign Up</Button>
                </div>
                <p><b>Not registered?</b><a href="/signup" className="border-effect"> Sign Up</a></p>
                <p className="mt-3 mb-0 text-center">Or continue with social account</p>
                <center>
                  <span className="cursor"><img src={Googlelogo} width={300} height={60}/></span>
                  </center>

                
              </form>
            </div>
           </div>
        </section>
    )
}
export default SignUp;