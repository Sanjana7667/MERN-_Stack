import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Chip from '@mui/material/Chip';
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { emphasize,styled } from '@mui/material/styles';
import DashboardBox from "../Dashboard/Components/dashboardBox";
import Rating from '@mui/material/Rating';
import React from "react";
import Slider from "react-slick";
const StyledBreadcrumb = styled(Chip)(({ theme }) => {
    const backgroundColor =
      theme.palette.mode === 'light'
        ? theme.palette.grey[100]
        : theme.palette.grey[800];
    return {
      backgroundColor,
      height: theme.spacing(3),
      color: theme.palette.text.primary,
      fontWeight: theme.typography.fontWeightRegular,
      '&:hover, &:focus': {
        backgroundColor: emphasize(backgroundColor, 0.06),
      },
      '&:active': {
        boxShadow: theme.shadows[1],
        backgroundColor: emphasize(backgroundColor, 0.12),
      },
    };
  });
const ProductDetails=()=>{
    var productSliderOptions={
        dots:false,
        infinite:false,
        speed:500,
        slidesToShow:1,
        slidesToScroll:1
    };
    var productSliderSmlOptions={
        dots:false,
        infinite:false,
        speed:500,
        slidesToShow:3,
        slidesToScroll:1
    };
    return(
        <>
        <div className="right-content w-100">
        <div className="card shadow border-0 flex-row p-4">
        <h5 className="product-list">Product View</h5>
        <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs">
        <StyledBreadcrumb
        component="a"
        href="#"
        label="Dashboard"
        icon={<HomeIcon fontSize="small" />}
      />
        <StyledBreadcrumb 
        label="Products" 
        component="a"
        href="#"
         />
         <StyledBreadcrumb 
        label="Product View" 
         />
      </Breadcrumbs>
        </div>
        <div className="card">
            <div className="col-md-12">
            <div className="row">
                <div className="col-md-5">
                    <h6 className="mt-2 mb-5"><b>Product Gallery</b></h6>
                    <Slider {...productSliderOptions}>
                        
                            <img src="https://m.media-amazon.com/images/I/61EtCqCyyUL._SY741_.jpg" className="w-100"/>
                           <img src="https://m.media-amazon.com/images/I/616OiSWrPYL._SY741_.jpg" className="w-100"/>
                           <img src="https://m.media-amazon.com/images/I/612fUHCagPL._SY741_.jpg" className="w-100"/>
                           <img src="https://m.media-amazon.com/images/I/61NEPKI5QzL._SY741_.jpg" className="w-100"/>
                           <img src="https://m.media-amazon.com/images/I/61G4j82MbzL._SY741_.jpg" className="w-100"/>
                    </Slider>
                    <Slider {...productSliderSmlOptions}>
                           <img src="https://m.media-amazon.com/images/I/61EtCqCyyUL._SY741_.jpg" className="w-100 pr-1 mt-3"/>
                           <img src="https://m.media-amazon.com/images/I/616OiSWrPYL._SY741_.jpg" className="w-100 pr-1 mt-3"/>
                           <img src="https://m.media-amazon.com/images/I/612fUHCagPL._SY741_.jpg" className="w-100 pr-1 mt-3"/>
                           <img src="https://m.media-amazon.com/images/I/61NEPKI5QzL._SY741_.jpg" className="w-100 pr-1 mt-3"/>
                           <img src="https://m.media-amazon.com/images/I/61G4j82MbzL._SY741_.jpg" className="w-100 mt-3"/>
                    </Slider>
                </div>
                <div className="col-md-7">
                      <h6 className="mb-5 mt-2"><b>Product Details</b></h6>
                      <h4>FableStreet Women's Polyester Elasticated Striped A Line Knee Length Skirt (Black)</h4>
                      <div className="productInfo">
                        <div className="row">
                            <div className="col-md-4 d-flex align-items-center">
                                <ul>
                               <li><span>Brand</span></li>
                               <li><span>Category</span></li>
                               <li><span >Color</span></li>
                               <li><span >Size</span></li>
                               <li><span >Price</span></li>
                               <li> <span >Stock</span></li>
                               <li> <span >Rating</span></li>
                               </ul>
                            </div>
                            <div className="col-md-8 d-flex align-items-center">
                            <ul>
                            <li><span>:   FableStreet</span></li>
                            <li><span>:   Women</span></li>
                            <li><span>:   Black & White, Red & White</span></li>
                            <li><span>:   XS, S, M, L, XL, XXL</span></li>
                            <li><span>:   <del>$41.00</del> <span className="text-danger">$37.00</span></span></li>
                            <li><span>:   3 available</span></li>
                            <li><span><Rating name="read-only" value={5} readOnly /></span></li>
                            </ul>
                            </div>
                            <h6 className="pt-5 pl-3"><b>Product Description</b></h6>
                            <p className="pt-2 pl-3 pr-3">This black and white, bias cut, mid-rise, A-line skirt has stripes, elasticated belt with hook & concealed zip for closure and attached Polyester lining. Made from fine Polyester Crepe, it's immensely soft with a flawless drape.
                            The hem of the skirt is intended to fall according to the image on a height of 5'3" to 5'5". Colour may vary slightly according to screen settings and resolution.</p>
                        </div>
                      </div>
                </div>
            </div>
          </div>
        </div>
        </div>
        
        </>
    )
}
export default ProductDetails;