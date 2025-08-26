import Button from '@mui/material/Button';
import { IoIosMenu } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa";
import { MdHome } from "react-icons/md";
import { IoShirt } from "react-icons/io5";
import {useState} from 'react';
import { GiDoubleNecklace } from "react-icons/gi";
import { GiRunningShoe } from "react-icons/gi";
import { GiLipstick } from "react-icons/gi";
import { IoMdWatch } from "react-icons/io";
const Navigations=()=>{
     const [isopenSidebarVal,setisopenSidebarVal]=useState(false);
     return (
        <nav>
        <div className="container">
            <div className="row">
              <div className="col-sm-3 navPart1">
                 <div className="catWrapper">
                   <Button className="allCatTab align-items-center" onClick={()=>setisopenSidebarVal(!isopenSidebarVal)}>
                    <span className='icon1'><IoIosMenu/></span>
                    <span class="text">ALL CATEGORIES</span>
                    <span className='icon2'><FaAngleDown/></span>
                   </Button>
                   <div className={`sidebarNav ${isopenSidebarVal===true ? 'open':''}`}>
                     <ul>
                       <li> <a href="/"><IoShirt/>MEN</a>
                       <div className="submenu">
                       <a href="/">T-Shirts</a><br/>
                       <a href="/">Shirts</a><br/>
                       <a href="/">Jeans</a><br/>
                       <a href="/">Shorts</a><br/>
                       <a href="/">Trousers</a><br/>
                       <a href="/">Sports & Activewear</a><br/>
                       <a href="/">Ethnicwear</a><br/>
                       <a href="/">Suits & Blazers</a>
                        </div></li>
                       <li> <a href="/"><GiRunningShoe />FOOTWEAR</a></li>
                       <li> <a href="/"><GiDoubleNecklace />JEWELLERY</a></li>
                       <li> <a href="/"><GiLipstick />MAKE UP</a></li>
                       <li> <a href="/"><IoMdWatch />ACCESSORIES</a></li>
                       
                     </ul>
                   </div>
                  </div>
              </div>
              <div className="col-sm-9 navPart2">
                 <ul className="list list-inline w-100">
                    <li className="list-inline-item"><a href="/"><MdHome/>Home</a></li>
                    <li className="list-inline-item">
                     <a href="/"><IoShirt/>Men</a>
                     <div className="submenu shadow">
                        <a href="/">Clothing</a><br/>
                        <a href="/">FootWear</a><br/>
                        <a href="/">Watches</a>
                     </div>
                     </li>
                    <li className="list-inline-item">
                     <a href="/">Women</a>
                     <div className="submenu shadow">
                        <a href="/">Clothing</a><br/>
                        <a href="/">FootWear</a><br/>
                        <a href="/">Jewellery</a><br/>
                        <a href="/">Make Up</a>
                     </div></li>
                    <li className="list-inline-item">
                     <a href="/">Kids</a>
                     <div className="submenu shadow">
                        <a href="/">Toys</a><br/>
                        <a href="/">Clothing</a><br/>
                        <a href="/">Footwear</a>
                     </div></li>
                    <li className="list-inline-item">
                     <a href="/">Watches</a>
                     <div className="submenu shadow">
                        <a href="/">Clothing</a><br/>
                        <a href="/">FootWear</a><br/>
                        <a href="/">Watches</a>
                     </div></li>
                    <li className="list-inline-item">
                     <a href="/">Gifts</a>
                     <div className="submenu shadow">
                        <a href="/">Clothing</a><br/>
                        <a href="/">FootWear</a><br/>
                        <a href="/">Watches</a>
                     </div></li>
                    <li className="list-inline-item"><a href="/">Contact Us</a></li>
                 </ul>
              </div>
            </div>
        </div>
    </nav>
     )
}
export default Navigations;