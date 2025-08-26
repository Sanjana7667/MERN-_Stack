import React from "react";
import Slider from "react-slick";

const HomeBanner=()=>{
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows:true,
        autoplay:true
      };
   return(
    <div className="homeBannerSection">
            <Slider {...settings}>
                <div className="item">
                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/BAU/Winterflip/Unrec/tophero/PC/Winter_Store._CB542298117_.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://cmsimages.shoppersstop.com/Estee_Lauder_Web_6967f9ffc7/Estee_Lauder_Web_6967f9ffc7.jpg" className="w-100"/>
                </div>
                
                <div className="item">
                    <img src="https://cmsimages.shoppersstop.com/Main_KV_web_3e7fb62284/Main_KV_web_3e7fb62284.png" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://cmsimages.shoppersstop.com/AHB_Web_8f32e4d8fe/AHB_Web_8f32e4d8fe.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://m.media-amazon.com/images/G/31/img21/Jewellery/2024/SS_24/Cat_page/FJ/Passpoert_to_style/Herotator_PC-4._SX3000_QL85_.jpg" className="w-100"/>
                </div>
                
                
            </Slider>
    </div>
   
   )
}
export default HomeBanner;