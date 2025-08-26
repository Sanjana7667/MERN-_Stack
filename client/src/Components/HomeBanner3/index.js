import React from "react";
import Slider from "react-slick";

const HomeBanner3=()=>{
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows:true,
        autoplay:true
      };
   return(
    <div className="hm3">
    <div className="homeBannerSection">
        <h3><center><b>CELEBS LOVED BRANDS</b></center></h3>
            <Slider {...settings}>
            
                <div className="item">
                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/jan/ART/Unrec/Celeb/PC/Kartik_Aaryan_362x550._CB537826851_.png" />
                </div>
                
                <div className="item">
                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/jan/ART/Unrec/Celeb/PC/Arjun_362x550._CB537826851_.png" />
                </div>
                <div className="item">
                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/jan/ART/Unrec/Celeb/PC/Tapsee_Pannu_362x550._CB537826851_.png" />
                </div>
                <div className="item">
                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/jan/ART/Unrec/Celeb/PC/Avneet_Kaur_362x550._CB537826851_.png" />
                </div>
                <div className="item">
                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/jan/ART/Unrec/Celeb/PC/Karisma_Kapoor_362x550._CB537826851_.png" ></img>
                </div>
                <div className="item">
                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/jan/ART/Unrec/Celeb/PC/Ananya_Panday_362x550._CB537826851_.png"/>
                </div>
                
                <div className="item">
                    <img src="https://m.media-amazon.com/images/G/31/img24/Fashion/AF/jan/ART/Unrec/Celeb/PC/MS_Dhoni_362x550._CB537826851_.png" />
                </div>
                
                
                
            </Slider>
    </div>
    </div>
   )
}
export default HomeBanner3;