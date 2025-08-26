import Rating from '@mui/material/Rating';
import { FaRegHeart, FaRupeeSign } from "react-icons/fa";
import { MdOutlineCompareArrows } from "react-icons/md";
import Button from '@mui/material/Button';
import {useState} from 'react';
import { TfiFullscreen } from 'react-icons/tfi';
import { IoClose } from "react-icons/io5";
import Quantity from '../Quantity';
import { BsCartFill } from "react-icons/bs";
const Cart=()=>{
    return(

        <section className="cartPage">
            <div className="container">
            <h2>Your Cart</h2>
                <p>There are <b>3</b> products in your cart.</p>

                <div className="row">
                <div className="col-md-9">
                <div className="table-responsive">
                    <table className="table">
                        <thead className="thead">
                        <tr>
                            
                            <th className="bg-secondary text-light" width="30%">Product</th>
                            <th className="bg-secondary text-light" width="40%">Unit Price</th>
                            <th className="bg-secondary text-light" width="10%">Quantity  /  Nos.</th>
                            <th className="bg-secondary text-light" width="10%">Subtotal</th>
                            <th className="bg-secondary text-light" width="10%">Remove</th>
                            
                        </tr>
                        </thead>
                       
                        <tbody>
                            <tr>
                                <td>
                                
                                <div class="image-container">
                                   <div className="item productItem1">
                                   <div className="imgWrapper">
                                    <center><a href="/product/1"><img src="https://m.media-amazon.com/images/I/51I-E-d3EpL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></a></center>
                                    <h3>Imsa Moda</h3>
                                 <h4>Men's Waffle Tank Tops</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />520</span>
                                 <span className="newprice text-danger"><FaRupeeSign />379</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                </div>
                                  </div> 
                                </td>
                                <td>
                                   <FaRupeeSign/>379
                                </td>
                                <td>
                                    <Quantity/>
                                </td>
                                <td>
                                   <FaRupeeSign/>379
                                </td>
                                <td>
                                    <span className="remove text-danger"><IoClose/></span>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                
                                <div class="image-container">
                                   <div className="item productItem1">
                                   <div className="imgWrapper">
                                    <center><a href="/product/1"><img src="https://m.media-amazon.com/images/I/51I-E-d3EpL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></a></center>
                                    <h3>Imsa Moda</h3>
                                 <h4>Men's Waffle Tank Tops</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />520</span>
                                 <span className="newprice text-danger"><FaRupeeSign />379</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                </div>
                                  </div> 
                                </td>
                                <td>
                                    <FaRupeeSign/>379
                                </td>
                                <td>
                                    <Quantity/>
                                </td>
                                <td>
                                   <FaRupeeSign/>379
                                </td>
                                <td>
                                    <span className="remove text-danger"><IoClose/></span>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                
                                <div class="image-container">
                                   <div className="item productItem1">
                                   <div className="imgWrapper">
                                    <center><a href="/product/1"><img src="https://m.media-amazon.com/images/I/51I-E-d3EpL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></a></center>
                                    <h3>Imsa Moda</h3>
                                 <h4>Men's Waffle Tank Tops</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />520</span>
                                 <span className="newprice text-danger"><FaRupeeSign />379</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                </div>
                                  </div> 
                                </td>
                                <td>
                                   <FaRupeeSign/>379
                                </td>
                                <td>
                                    <Quantity/>
                                </td>
                                <td>
                                    <FaRupeeSign/>379
                                </td>
                                <td>
                                    <span className="remove text-danger"><IoClose/></span>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                
                                <div class="image-container">
                                   <div className="item productItem1">
                                   <div className="imgWrapper">
                                    <center><a href="/product/1"><img src="https://m.media-amazon.com/images/I/51I-E-d3EpL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></a></center>
                                    <h3>Imsa Moda</h3>
                                 <h4>Men's Waffle Tank Tops</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />520</span>
                                 <span className="newprice text-danger"><FaRupeeSign />379</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                </div>
                                  </div> 
                                </td>
                                <td>
                                    <FaRupeeSign/>379
                                </td>
                                <td>
                                    <Quantity/>
                                </td>
                                <td>
                                    <FaRupeeSign/>379
                                </td>
                                <td>
                                    <span className="remove text-danger"><IoClose/></span>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                
                                <div class="image-container">
                                   <div className="item productItem1">
                                   <div className="imgWrapper">
                                    <center><a href="/product/1"><img src="https://m.media-amazon.com/images/I/51I-E-d3EpL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></a></center>
                                    <h3>Imsa Moda</h3>
                                 <h4>Men's Waffle Tank Tops</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />520</span>
                                 <span className="newprice text-danger"><FaRupeeSign />379</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                </div>
                                  </div> 
                                </td>
                                <td>
                                    <FaRupeeSign/>379
                                </td>
                                <td>
                                    <Quantity/>
                                </td>
                                <td>
                                    <FaRupeeSign/>379
                                </td>
                                <td>
                                  <span className="remove text-danger"><IoClose/></span>
                                </td>
                            </tr>
                    </tbody>
                    </table>
                </div>
            </div>
            <div className="col-md-3">
               <div className="card shadow cartDetails">
                <h4>CART TOTALS</h4>
                <div className="carttotalsdiv">
                    <span>Subtotal</span>
                    <span className="text-purple"><FaRupeeSign/>1299</span>
                </div>
                <div className="carttotalsdiv">
                    <span>Shipping</span>
                    <span className="text-purple"><b>Free</b></span>
                </div>
                <div className="carttotalsdiv">
                    <span>Estimate for</span>
                    <span className="text-purple">United Kingdom</span>
                </div>
                <div className="carttotalsdiv">
                    <span>Total</span>
                    <span className="text-purple"><FaRupeeSign/>1299</span>
                </div> 
                <div className="carttotalsdiv">
                <Button className="totalcart"><BsCartFill/>Add to Cart</Button>  
                </div>             
               </div>
            </div>
            </div>
            </div>
        </section>
    )
}
export default Cart;