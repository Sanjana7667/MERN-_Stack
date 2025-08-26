import Rating from '@mui/material/Rating';
import { FaRupeeSign } from "react-icons/fa";
import QuantityBox from '../../Components/QuantityBox';
import { TiHeartFullOutline } from "react-icons/ti";
import { MdOutlineCompareArrows } from "react-icons/md";
import Button from '@mui/material/Button';
import {useState} from 'react';
import RelatedProducts from './RelatedProducts';
import RecentlyViewed from './RecentlyViewed';

const ProductDetails=()=>{
    const[activeSize,setActiveSize]=useState(null);
    const[activeTabs,setActiveTabs]=useState(0);
    const isActive=(index)=>{
        setActiveSize(index);
    }
    return(
        <section className="productDetails section">
            <div className="container">
                <div className="row">
                    <div class="col-md-5">
                        <img src="https://m.media-amazon.com/images/I/61Ds3ub3uSL._AC_UL480_FMwebp_QL65_.jpg"/>
                    </div>
                    <div className="col-md-7">
                      <h2 className="text-capitalize"><b>Men's Solid Slim Fit Casual Shirt</b></h2>
                        <ul className="list list-inline d-flex align-items-center">
                        <li className="list-inline-item">
                        <div className="detailswrapper">
                        <span>Brand</span>
                        <span><b>:  ShoppersStop</b></span>
                       </div>
                       </li>
                       <li className="list-inline-item">
                        <div className="detailswrapper">
                        <Rating name="read-only" value={4.5} precision={0.5} readOnly />
                        
                        </div>
                       </li>
                       </ul>
                       <br/>
                      
                        <div className="info">
                         <span className="oldprice text-danger"><FaRupeeSign/>1299</span>
                         <span className="newprice text-success"><FaRupeeSign/>989</span>
                         </div>
                        
                        <span className="badge badge-success text-dark">IN STOCK</span>
                        <p className="ex">Trrgr hsdj eocjf fgjf ggjj for ddgrg ghelajd fanny frkfmdef msnfeuf hgfgo thog sdf. Lsd ygdfg ghyk gesf hfvhjkikmdd dgjrxvy fgfdd fff hhff sopecl wetec tyrdr foggm, tbfg gefssgrg hfxbgn jyjukuk kikjf fdfdfd. Frws frnad hij ack thi i gothis ro m sfsr lufivv. Sanddfj godfk monske yofjnr rabittd fsfm4 griddsmf doedsdg catyff gmoeny mfoenge mgornge.</p>
                        <div className="detailswrapper">
                            
                            <div className="productSize">
                            <ul className="list list-inline">
                             <span>Size :
                                <li className="list-inline-item"><a className={`tag ${activeSize === 0? 'active' : ''} `} onClick={()=>isActive(0)}>XS</a></li>
                                <li className="list-inline-item"><a className={`tag ${activeSize === 1? 'active' : ''} `} onClick={()=>isActive(1)}>S</a></li>
                                <li className="list-inline-item"><a className={`tag ${activeSize === 2? 'active' : ''} `} onClick={()=>isActive(2)}>M</a></li>
                                <li className="list-inline-item"><a className={`tag ${activeSize === 3? 'active' : ''} `} onClick={()=>isActive(3)}>L</a></li>
                                <li className="list-inline-item"><a className={`tag ${activeSize === 4? 'active' : ''} `} onClick={()=>isActive(4)}>XL</a></li>
                                <li className="list-inline-item"><a className={`tag ${activeSize === 5? 'active' : ''} `} onClick={()=>isActive(5)}>XXL</a></li>
                                </span>     
                            </ul>
                            </div>
                        </div>
                         <div className="detailswrapper">
                            <QuantityBox/>
                        </div>
                            <div className="wishlist">
                            <Button className="wishlistbtn"><TiHeartFullOutline />ADD TO WISHLIST</Button>
                            <Button className="comparebtn"><MdOutlineCompareArrows />COMPARE</Button>
                           
                         </div>
                   </div>
                </div>
                <div className="productDetailsTabs">
                    <div className="customTabs">
                        <ul className="list list-inline">
                            <li className="list-inline-item">
                                <Button className={`${activeTabs===0 && 'active'}`}
                                 onClick={()=>{setActiveTabs(0)}}>Description</Button>
                            </li>
                            <li className="list-inline-item">
                                <Button className={`${activeTabs===1 && 'active'}`}
                                 onClick={()=>{setActiveTabs(1)}}>Additional Info</Button>
                            </li>
                            <li className="list-inline-item">
                                <Button className={`${activeTabs===0 && 'active'}`}
                                 onClick={()=>{setActiveTabs(2)}}>Reviews</Button>
                            </li>
                        </ul>
                        <br/>
                        { 
                            activeTabs===0 && 
                            <div className="tabContent">
                                <p>This Casual Shirt has a Mandarin collar , long sleeves with button cuffs , full buttoned placket on the front, yoke on the back, curved hem
Pair this along with a good pair of denim or chinos and loafers / Espadrilles for a Sharp and Dapper look
This material comes with 100 % Premium Cotton
Cotton rich fabric for crisp Casual look
Wash care : Risen Wash</p>
                                </div>

                        }
                        {  activeTabs===1 && 
                          <div className="tabContent">
                            <div className="table-responsive">
                                <table className="table table-bordered">
                                    <tbody>
                                    <tr class="stand up">
                                            <th>Manufacturer</th>
                                            <td>
                                                <p>Swastik Creation, Swastik Creation -B-21, Bharat Ind. Estate, Sewree (w) ,Mumbai-15, Email - dennislingoshirts@gmail.com, Phone No. 022-22010742 </p>
                                            </td>
                                        </tr>
                                        <tr class="stand up">
                                            <th>Item Weight</th>
                                            <td>
                                                <p>500 g</p>
                                            </td>
                                        </tr>
                                        <tr class="stand up">
                                            <th>Item Dimensions LxWxH</th>
                                            <td>
                                                <p>30 x 25 x 3 Centimeters</p>
                                            </td>
                                        </tr>
                                        <tr class="stand up">
                                            <th>Net Quantity</th>
                                            <td>
                                                <p>1 count</p>
                                            </td>
                                        </tr>
                                        <tr class="stand up">
                                            <th>Included Components</th>
                                            <td>
                                                <p>Casual Shirt</p>
                                            </td>
                                        </tr>
                                        <tr class="stand up">
                                            <th>Generic Name</th>
                                            <td>
                                                <p>Casual Shirts</p>
                                            </td>
                                        </tr>
                                        
                                    </tbody>
                                </table>
                              </div>
                              </div>
                              

                        }
                         { 
                            activeTabs===2 && 
                            <div className="tabContent">
                                <div className="row">
                                   
                                <div className="card reviewsCard">
                               
        <ul className="list list-inline">
    
         <li className="list-inline-item">
      
            <img 
                src="https://wp.alithemes.com/html/nest/demo/assets/imgs/blog/author-2.png" 
                alt="Rinku Verma"
            />
            <h5>Rinku Verma</h5> 
            <span>This shirt is great, I love this shirt. I wore it for my friend's birthday and I received many compliments.</span>
           
        </li>
        </ul>
        <Rating 
                name="half-rating-read" 
                value={4.5} 
                precision={0.5} 
                readOnly 
            />

    </div>

                                    <form className="reviewform">
                                        <h4>Add a Review</h4><br/>
                                        <div className="form-group">
                                            <textarea className="form-control" placeholder="Write a Review" name="review"></textarea>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <input type="text" className="form-control" placeholder="Name" name="userName"/>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <Rating name="rating" value={4.5} precision={0.5}/>
                                                </div>
                                            </div>
                                        </div>
                                        <br/>
                                        <div className="form-group">
                                            <Button type="submit" className="btn-g btn-lg">Submit Review</Button>
                                        </div>
                                    </form>

                                    </div>
                                    </div>

                        }
                    </div>
                </div>
                <br/>
                <h3>Related Products</h3>
                <RelatedProducts/>
                <br/><br/><br/>
                <h3>Recently Viewed Products</h3>
                <RecentlyViewed/>
            </div>
        </section>
    )
}
export default ProductDetails;