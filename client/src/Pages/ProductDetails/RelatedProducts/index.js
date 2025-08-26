import {TfiFullscreen} from 'react-icons/tfi';
import { FaRegHeart } from "react-icons/fa6";
import { FaRupeeSign } from "react-icons/fa";
import Button from '@mui/material/Button';
import { useContext } from 'react';
import Slider from 'react-slick';
import { MyContext } from '../../../App';
import ProductModal from '../../../Components/ProductModal';


const RelatedProducts = (props) => {
    const {viewProductDetails}=useContext(MyContext);
    const { closeProductModal }=useContext(MyContext);
    const handleClick = () => {
        if (typeof viewProductDetails === 'function') {
            viewProductDetails();
        } else {
            console.error('viewProductDetails is not a function');
        }
    };
    var productsSliderOptions = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        variableWidth: false, // Allows slides to dynamically adjust width
      
        
      };

    return (
       
        <Slider {...productsSliderOptions}>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/512GnS5BwqL._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/51j2mBT8iiL._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/71Dlt6i554L._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/71BfHmJgTtL._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/61Ds3ub3uSL._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/61Ds3ub3uSL._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/71Dlt6i554L._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/71s4xC1F9XL._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/61Ds3ub3uSL._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/51j2mBT8iiL._AC_UL480_FMwebp_QL65_.jpg" 
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        <div className={`productItem ${props.itemView}`}>
            <div className="image-container">
                <div className="item productItem1">
                    <div className="imgWrapper">
                       
                            <img 
                                src="https://m.media-amazon.com/images/I/512GnS5BwqL._AC_UL480_FMwebp_QL65_.jpg"
                                alt="Product"
                                className="product-image"
                            />
                      
                        <h3>Mavinclub</h3>
                        <h4>Men Printed, Typography T-Shirt</h4>
                        <div className="d-flex">
                            <span className="oldprice"><FaRupeeSign />1299</span>
                            <span className="newprice text-danger"><FaRupeeSign />799</span>
                        </div>
                        <div className="actions">
                            <Button onClick={()=>handleClick()} onClose={()=>closeProductModal()}><TfiFullscreen /></Button>
                            <Button><FaRegHeart /></Button>
                        </div>
                    </div>
                </div>
            </div>
            <ProductModal />
        </div>
        </Slider>
    );
}

export default RelatedProducts;