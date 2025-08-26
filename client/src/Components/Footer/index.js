import { GiLargeDress } from "react-icons/gi";
import { FaRupeeSign } from "react-icons/fa";
import { CiDeliveryTruck } from "react-icons/ci";
import { RiDiscountPercentLine } from "react-icons/ri";
import { ImPriceTags } from "react-icons/im";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
const Footer=()=>{
    return(
        <footer>
            <div className="footer-class">
            <div className="container-fluid">
                <div className="row">
                  <div className="col">
                    
                        <span><GiLargeDress /></span>
                        <span>Everyday fresh products</span>
                    
                    </div>
                    <div className="col">
                    
                         <span><CiDeliveryTruck /></span>
                        <span>Free delivery for orders above Rs.800</span>
                    
                    </div>
                    <div className="col">
                    
                         <span><RiDiscountPercentLine /></span>
                        <span>Daily Mega Discounts</span>
                    
                    </div>
                    <div className="col">
                    
                         <span><ImPriceTags /></span>
                        <span>Best price on the market</span>
                        
                    </div>
                    
                </div>
            
                <div className="secondcol">
                    
                        <ul>
                        <h5><b>TOP CATEGORIES</b></h5>
                            <li><a href="#">MEN</a></li>
                            <li><a href="#">WOMEN</a></li>
                            <li><a href="#">KIDS</a></li>
                            <li><a href="#">BEAUTY</a></li>
                            <li><a href="#">WATCHES</a></li>
                            <li><a href="#">GIFT</a></li>
                        </ul>
                    
                    
                        <ul>
                        <h5><b>STORE AND SITES</b></h5>
                            <li><a href="#">ABOUT US</a></li>
                            <li><a href="#">CONTACT US</a></li>
                            <li><a href="#">CORPORATE SITE</a></li>
                            <li><a href="#">STORE LOCATOR</a></li>
                            <li><a href="#">CAREERS</a></li>
                            
                        </ul>
                    
                        <ul>
                        <h5><b>POLICIES</b></h5>
                            <li><a href="#">TERMS OF USE</a></li>
                            <li><a href="#">PRIVACY</a></li>
                            <li><a href="#">DELIVERY POLICY</a></li>
                            <li><a href="#">EXCHANGE & RETURN</a></li>
                            <li><a href="#">CANCELLATION</a></li>
                            <li><a href="#">TRACK ORDERS</a></li>
                        </ul>
               
                   
                        <ul>
                        <h5><b>AVAILABLE IN</b></h5>
                            <li><a href="#">BANGALORE</a></li>
                            <li><a href="#">HYDERABAD</a></li>
                            <li><a href="#">PUNE</a></li>
                            <li><a href="#">GUJARAT</a></li>
                            <li><a href="#">TAMIL NADU</a></li>
                            <li><a href="#">DELHI</a></li>
                        </ul>
                  
                    
                        <ul>
                        <h5><b>LET US HELP YOU</b></h5>
                            <li><a href="#">STEAL-A-DEAL APP DOWNLOAD</a></li>
                            <li><a href="#">100% PURCHASE PROTECTION</a></li>
                            <li><a href="#">YOUR ACCOUNT</a></li>
                            <li><a href="#">HELP</a></li>
                        </ul>
                        </div>
                        <div className="copyright">
                         <ul className="list list-inline"> 
                            <li className="list-inline-item">  
                           <a href="#"><p>Copyright 2024. All rights reserved.</p></a>
                         </li>
                          <li className="list-inline-item">
                             <a href="#"><FaFacebookF /></a>
                             
                         </li>
                         <li className="list-inline-item">
                             <a href="#"><FaTwitter /></a>
                         </li>
                         <li className="list-inline-item">
                             <a href="#"><FaInstagram /></a>
                         </li>
                          </ul>
                         </div>   
               </div>
                        
            </div>
        </footer>
    )
}
export default Footer;