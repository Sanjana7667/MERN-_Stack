import HomeBanner from '../../Components/HomeBanner';
import HomeBanner2 from '../../Components/HomeBanner2';
import HomeCat from '../../Components/HomeCat';
import Button from '@mui/material/Button';
import { FaArrowRight } from "react-icons/fa";
import React, { useContext } from "react";
import Slider from "react-slick";
import Rating from '@mui/material/Rating';
import { FaRupeeSign } from "react-icons/fa";
import { TbViewportWide } from 'react-icons/tb';
import {TfiFullscreen} from 'react-icons/tfi';
import { FaRegHeart } from "react-icons/fa6";
import { AiOutlineFullscreen } from "react-icons/ai";
import { IoMailOutline } from "react-icons/io5";
import ProductModal from '../../Components/ProductModal';
import {useState} from 'react';
import { MdOutlineMenu } from 'react-icons/md';
import { MdMenuOpen } from 'react-icons/md';
import { MyContext } from '../../App';
import HomeBanner3 from '../../Components/HomeBanner3';
const Home=()=>{
   const context=useContext(MyContext)
    var topBrandsSliderOptions = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        
        slidesToScroll: 3
      };
      var productsSliderOptions = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 4,
        variableWidth: false, // Allows slides to dynamically adjust width
      
        
      };
      const [isOpenProductModal,setisOpenProductModal]=useState(false);
      const viewProductDetails=(id)=>{
          setisOpenProductModal(true);
      }
      const closeProductModal=()=>{
         setisOpenProductModal(false);
     }
    return(
        <>
        <HomeBanner/>
        <HomeCat/>
        <Button className="rounded-circle mr-3" onClick={()=>context.setIsToggleSidebar(!context.isToggleSidebar)}>
               {
                context.isToggleSidebar===false ?  <MdMenuOpen/> : <MdOutlineMenu/>
               }
               </Button>
        <section className="homeProducts">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-3">
                        <div className="banner">
                         <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/BAU/Winterflip/Rec/Winterscroll/PC/Sweatshirt_Sweaters__More_Women_390x550._CB542283681_.png" className="cursor"/>
                         </div>
                    </div>
                    <div className="col-md-9">
                    
                        <div className="info">
                            <h3>TOP BRANDS</h3>
                            <Button className="viewall">View All <FaArrowRight /></Button>
                            
                        </div>
                        <p className="para">Do not miss the current offers until the end of March.</p>
                        <div className="product_row">
                        <Slider {...topBrandsSliderOptions}>
                            
                                 <div>
                                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/BAU/Winterflip/UnRec/TopBrands/Anni_designer_564x1012._SX564_QL85_FMpng_.png" className="image"/>
                                 </div>
                           
                            
                                 <div>
                                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/BAU/Winterflip/UnRec/TopBrands/Allen_solly__M_W_564x1012._SX564_QL85_FMpng_.png" className="image"/>
                                 </div>
                        
                                 <div>
                                 
                                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/BAU/Winterflip/UnRec/TopBrands/Bata_Shoes_564x1012._SX564_QL85_FMpng_.png" className="image"/>
                                 </div>
                           
                                 <div>
                                 
                                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/BAU/Winterflip/UnRec/TopBrands/Symbol_564x1012._SX564_QL85_FMpng_.png" className="image"/>
                                 </div>
                            
                                <div >
                                
                                    <img src="https://m.media-amazon.com/images/G/31/img2020/fashion/WomensApparel2024/p0bau/Libas_564x1012._SX564_QL85_FMpng_.png" className="image"/>
                                 </div>
                           
                           
                                 <div>
                                    <img src="https://m.media-amazon.com/images/G/31/img2020/fashion/WomensApparel2024/p0bau/F21_564x1012._SX564_QL85_FMpng_.png" className="image"/>
                                 </div>
                           
                        
                                 <div>
                                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/BAU/Winterflip/Rec/Topbrands2/Mob/v1/Casio_564x1012._SX564_QL85_FMpng_.png" className="image"/>
                                 </div>
                         
                            
                            
                        </Slider>
                        
                    </div>
                    </div>
                    </div>
                      
                            
                       </div>
                       
                       <div className="bestsellers">
                        <center>
                    <div className="information">
                        <h3> BEST SELLERS</h3>
                        <p className="para">Check out some of our most sold items.</p>
                    </div>
                    </center>
                         
                        <Slider {...productsSliderOptions}>
                        <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/618gl+jmQnL._AC._SR360,460.jpg" className="image1"/></center>
                                    <h3>Bata</h3>
                                 <h4>Women's Selah Slipon Casual Shoes</h4>
                                 <span className="text-success"><center>40+ bought in past month</center></span>
                                 <Rating className="rating" name="read-only" value={4} readOnly size="small" precision={0.5} />
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />499</span>
                                 <span className="newprice text-danger"><FaRupeeSign />299</span>
                                </div>
                                    <div className="actions">
                                       <Button onClick={()=>viewProductDetails(1)}><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/71bCQre1+6L._AC_UL480_QL65_.jpg" className="image1"/></center>
                                    <h3>GLARE & BLAIR</h3>
                                 <h4>Solid Turtle Neck Regular Fit Casual Bodycon Dress</h4>
                                 <span className="text-success"><center>20+ bought in past month</center></span>
                                 <Rating className="rating" name="read-only" value={3} readOnly size="small" precision={0.5} />
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />1299</span>
                                 <span className="newprice text-danger"><FaRupeeSign />899</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/612fKg2Ji4L._AC_UL480_QL65_.jpg" className="image1"/></center>
                                    <h3>PURVAJA</h3>
                                 <h4>Women's Fit & Flare Knee Length Dress</h4>
                                 <span className="text-success"><center>100+ bought in past month</center></span>
                                 <Rating className="rating" name="read-only" value={5} readOnly size="small" precision={0.5} />
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />1499</span>
                                 <span className="newprice text-danger"><FaRupeeSign />1299</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/61dhfiECXXL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>BIBA</h3>
                                 <h4>Solid Women Yellow Cotton Straight Kurta</h4>
                                 <span className="text-success"><center>75+ bought in past month</center></span>
                                 <Rating className="rating" name="read-only" value={5} readOnly size="small" precision={0.5} />
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />799</span>
                                 <span className="newprice text-danger"><FaRupeeSign />599</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    
                                    <center><img src="https://m.media-amazon.com/images/I/71ovBo96PEL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>BIBA</h3>
                                    <h4>Women Rayon Printed Straight Kurta</h4>
                                    <span className="text-success"><center>30+ bought in past month</center></span>
                                 <Rating className="rating" name="read-only" value={4} readOnly size="small" precision={0.5} />
                                 <div className="d-flex">
                                 <div className="oldprice"><FaRupeeSign />1299</div>
                                 <div className="newprice text-danger"><FaRupeeSign />999</div>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                       
                                    </div>
                                    
                                 
                                
                                 </div>
                                 
                                
                            </div>
                            
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/71OBVZ-69WL._AC_UL480_QL65_.jpg" className="image1"/></center>
                                    <h3>Ben Martin</h3>
                                 <h4>Men's Denim Cotton Oversized Baggy Fit Jeans</h4>
                                 <span className="text-success"><center>25+ bought in past month</center></span>
                                 <Rating className="rating" name="read-only" value={4} readOnly size="small" precision={0.5} />
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />999</span>
                                 <span className="newprice text-danger"><FaRupeeSign />699</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/61Azep04SwL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>Wear Your Opinion</h3>
                                 <h4>Men's plus size Fleece Zipper Hoodie Jacket</h4>
                                 <span className="text-success"><center>60+ bought in past month</center></span>
                                 <Rating className="rating" name="read-only" value={5} readOnly size="small" precision={0.5} />
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />1399</span>
                                 <span className="newprice text-danger"><FaRupeeSign />1199</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                
                            </div>
                            
                            
                            
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/71CWiMfC77L._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>Amazon Brand Symbol</h3>
                                 <h4>Men's solid Regular Casual Shirt</h4>
                                 <span className="text-success"><center>50+ bought in past month</center></span>
                                 <Rating className="rating" name="read-only" value={4} readOnly size="small" precision={0.5} />
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />1699</span>
                                 <span className="newprice text-danger"><FaRupeeSign />999</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            </Slider>
                            </div>
                          <HomeBanner3/>
                        
                        <div className="information">
                        <h3><b><center>NEW PRODUCTS</center></b></h3>
                        </div>
                        
                        
                        <div class="image-container">
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/51I-E-d3EpL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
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
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/41dVUy59lwL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>LAKME</h3>
                                 <h4>Forever Matte Liquid Lip Colour, Nude Twist</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />373</span>
                                 <span className="newprice text-danger"><FaRupeeSign />301</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/51+sn8fCMvL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>LAKME</h3>
                                 <h4>Absolute White Wet & Dry Compact Powder</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />799</span>
                                 <span className="newprice text-danger"><FaRupeeSign />629</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/81blDV1VXWL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>Gudwear</h3>
                                 <h4>Stylish Printed Top For Women</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />449</span>
                                 <span className="newprice text-danger"><FaRupeeSign />349</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/61pCn6DowvS._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>Leather Retail</h3>
                                 <h4>Men's Solid Black Jacket</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />1999</span>
                                 <span className="newprice text-danger"><FaRupeeSign />1692</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/71QoSMBhfVL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>Fossil</h3>
                                 <h4>Analog White-Dial Men's Watch</h4>
                              
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />13999</span>
                                 <span className="newprice text-danger"><FaRupeeSign />9999</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/515RauXZO-L._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>KOTTY</h3>
                                 <h4>Womens' Co-Ord Blazer & Trouser Set</h4>
                               
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />1299</span>
                                 <span className="newprice text-danger"><FaRupeeSign />999</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/71hsUZFJuIL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>KZULLY</h3>
                                 <h4>Womens' Rayon Smocked Dress</h4>
                            
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />899</span>
                                 <span className="newprice text-danger"><FaRupeeSign />599</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/51Lk+TigaOL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>KZULLY</h3>
                                 <h4>Women A-Line Dress With Pleats</h4>
                                 
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />799</span>
                                 <span className="newprice text-danger"><FaRupeeSign />499</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            <div className="item productItem1">
                                 <div className="imgWrapper">
                                    <center><img src="https://m.media-amazon.com/images/I/61Ds3ub3uSL._AC_UL480_FMwebp_QL65_.jpg" className="image1"/></center>
                                    <h3>Mavinclub</h3>
                                 <h4>Men Printed, Typography T-Shirt</h4>
                                <div className="d-flex">
                                 <span className="oldprice"><FaRupeeSign />1299</span>
                                 <span className="newprice text-danger"><FaRupeeSign />799</span>
                                </div>
                                    <div className="actions">
                                       <Button><TfiFullscreen/></Button>
                                       <Button><FaRegHeart/></Button>
                                    </div>
                                 </div>
                                 
                            </div>
                            </div>
                            {
                              isOpenProductModal===true && <ProductModal closeProductModal={closeProductModal}/>
                            }
                             {/*<ProductModal/>*/}
                            <HomeBanner2/>
                            <section className="endsection">
                              <div className="container">
                                 <div className="row">
                                    
                                    <div className="col-md-7">
                                         <p className="text-white"><FaRupeeSign />250 discount on your first order</p>
                                         <h3 className="text-white">Join our newsletter and get...</h3>
                                         <p className="text-light">Join our email subscription now to get updates on promotions and coupons.</p>
                                         <form><br/>
                                         
                                         <IoMailOutline /><input type="text"placeholder="Your email address..."/>
                                         <Button>Subscribe</Button>
                                         
                                        </form>
                                    </div>
                                    <div className="col-md-5">
                                         <img src="https://i.pinimg.com/originals/5e/05/41/5e0541124d1a347f88e625260de0e53e.jpg"/>
                                       
                                    </div>
                                    
                                   
                                   
                                 </div>
                              </div>
                            </section>
                           
                              
                                 
                          
                       
                      
        </section>
       </>
    )
}
export default Home;