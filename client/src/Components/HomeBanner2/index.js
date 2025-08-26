import React from "react";
import Slider from "react-slick";

const HomeBanner2=()=>{
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows:true,
        autoplay:true
      };
   return(
    <div className="hm2">
    <div className="homeBannerSection">
            <Slider {...settings}>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2023/07/5-Ways-To-Style-A-Camp-Collar-Shirt_banner.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2023/08/8-Kurtas-For-Men-For-Every-Occasion.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2024/02/2024-Jewellery-Trends-Thatll-Take-Your-Outfits-From-Drab-To-Fab.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2022/02/Joggers-Men-Guide_web02.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2023/07/5-Mens-Watches-Under-%E2%82%B95000-That-Look-Expensive-AF_banner.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2024/05/Linen-Alure-Your-Breezy-Guide-To-Summer-Time-Fashion.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2021/10/Under-5k-buying-guide-web.jpg" className="w-100"/>
                </div>
                
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2024/05/Slay-Your-Next-Brunch-Crafting-The-Perfect-OOTD.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2021/11/Athleisure-buyingGuide_web02.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2023/11/5-Best-Polo-T-Shirts-For-The-Dapper-Dude.jpg" className="w-100"/>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2022/02/Group-2.jpg" className="w-100"></img>
                </div>
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2022/03/Blazer-Fest-Guide-buyingGuide_web02.jpg" className="w-100"/>
                </div>
                
                <div className="item">
                    <img src="https://stylehub.shoppersstop.com/wp-content/uploads/2021/07/shorts-story-Web.jpg" className="w-100"/>
                </div>
                
                
                
            </Slider>
    </div>
    </div>
   )
}
export default HomeBanner2;