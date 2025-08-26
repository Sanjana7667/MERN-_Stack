import {TfiFullscreen} from 'react-icons/tfi';
import { FaRegHeart } from "react-icons/fa6";
import { FaRupeeSign } from "react-icons/fa";
import Button from '@mui/material/Button';
import ProductModal from '../ProductModal';
import { MyContext } from '../../App';
import { useContext } from 'react';

const ProductItem = (props) => {
    const {viewProductDetails}=useContext(MyContext);
    const { closeProductModal }=useContext(MyContext);
    const handleClick = () => {
        if (typeof viewProductDetails === 'function') {
            viewProductDetails();
        } else {
            console.error('viewProductDetails is not a function');
        }
    };

    return (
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
    );
}

export default ProductItem;