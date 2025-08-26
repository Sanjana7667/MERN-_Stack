import { IoMdClose } from "react-icons/io";
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import { FaRupeeSign } from "react-icons/fa";
import Rating from '@mui/material/Rating';
import QuantityBox from "../QuantityBox";
import { TiHeartFullOutline } from "react-icons/ti";
import { MdOutlineCompareArrows } from "react-icons/md";
import {useContext, useState} from 'react';
import { MyContext } from "../../App";

const ProductModal=()=>{

    const { isOpenProductModal, closeProductModal } = useContext(MyContext);
    return(
        <Dialog 
        open={isOpenProductModal} 
        className="productModal" 
        onClose={closeProductModal}
    > 
        <Button className="close_" onClick={()=>closeProductModal()}><IoMdClose /></Button>
        <h4>Women's Selah Slipon Casual Shoes</h4>
        <div className="pmodal">
        <div className="pmodal-inner">
            <span>Brand:  <b>Bata</b>   <Rating name="read-only" value={4} size="small" precision={0.5} readOnly /></span>
            
        </div>
        </div>
        <hr/>
        <div className="row productdetailsmodal">
            <div className="col-md-5">
                <div className="imgwrap">
                <img src="https://m.media-amazon.com/images/I/618gl+jmQnL._AC._SR360,460.jpg" width={400} height={500}/>
            </div>
            </div>
            <div className="col-md-7">
                <div className="info">
                    <span className="oldprice"><FaRupeeSign/>499</span>
                    <span className="newprice text-danger"><FaRupeeSign/>299</span>
                    
                </div>
                <span className="badge text-success">IN STOCK</span>
                <p>sd sds sdsdsds sdsds sdsds s sdsdsds sdsdsds ssdsds d sdsss sdssdsdsdsd sdsdsds sdssd ssdsd ssdsdss sdsdsds sdsdsd</p>
                <QuantityBox/>
                <div className="wishlist">
                    <Button className="wishlistbtn"><TiHeartFullOutline />ADD TO WISHLIST</Button>
                    <Button className="comparebtn"><MdOutlineCompareArrows />COMPARE</Button>
                </div>
            </div>
        </div>
    </Dialog>
    )
}
export default ProductModal;
