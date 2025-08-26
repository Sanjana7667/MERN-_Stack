import React from "react";
import Slider from "react-slick";
const HomeCat=()=>{
    
       var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 8,
        slidesToScroll: 1,
        arrows:true,
        autoplay:false
      };
   return(
    
    <div className="homeCat">
        <div className="information">
            <h3><b>FEATURED CATEGORIES</b></h3>
            </div>
            <Slider {...settings}>
            
                <div className="homeCatItem text-center">
                    <img src="https://rukminim2.flixcart.com/image/612/612/xif0q/sari/x/w/h/free-khushi-peach-villagius-unstitched-original-imagpfnd2mharyf6.jpeg?q=70" className="w-100"/>
                     <h6>Sarees</h6>
                </div>
                <div className="homeCatItem text-center">
                    <img src="https://rukminim2.flixcart.com/image/612/612/xif0q/kurta/z/i/g/xl-sa19kr1373p-surhi-original-imah7sy7v52hej3n.jpeg?q=70" className="w-100"/>
                     <h6>Kurtas & Sets</h6>
                </div>
                
                <div className="homeCatItem text-center">
                    <img src="https://rukminim2.flixcart.com/image/612/612/l0fm07k0/dress/t/7/f/xl-ldr11592-crayonprt-pluss-original-imagc7smhfs3y3fz.jpeg?q=70" className="w-100"/>
                    <h6>Dresses</h6>
                </div>
                
                
                <div className="homeCatItem text-center">
                    <img src="https://m.media-amazon.com/images/I/51zzJw-JgQL._AC_UL480_FMwebp_QL65_.jpg" className="w-100"/>
                    <h6>Make Up</h6>
                </div>
                
                <div className="homeCatItem text-center">
                    <img src="https://rukminim2.flixcart.com/image/612/612/xif0q/watch/n/m/7/1-3254nm01-fastrack-men-original-imah4ncqynd7fzdp.jpeg?q=70" className="w-100"/>
                    <h6>Watches & Smart Watches</h6>
                </div>
                <div className="homeCatItem text-center">
                    <img src="https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/8/p/c/42-28055954-here-now-original-imah4zzgxfyeps4g.jpeg?q=70" className="w-100"/>
                     <h6>Shirts</h6>
                </div>
                
                <div className="homeCatItem text-center">
                    <img src="https://rukminim2.flixcart.com/image/612/612/xif0q/shopsy-jewellery-set/x/r/d/ss-22191-necklace-earring-maang-tikka-set-r-a-enterprises-original-imah4mgsvngsn6zq.jpeg?q=70" className="w-100"/>
                    <h6>Jewellery</h6>
                </div>
                
                <div className="homeCatItem text-center">
                    <img src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/r/9/f/6-assg1356-white-l-teal-6-abros-white-l-teal-original-imagxpdxuzvzmh9b.jpeg?q=70" className="w-100"/>
                    <h6>Sports shoes</h6>
                </div>
                <div className="homeCatItem text-center">
                    <img src="https://rukminim2.flixcart.com/image/612/612/xif0q/jean/5/4/g/30-jogger-fit-jean-002-gajanand-original-imah4efkbbfgyzam.jpeg?q=70" className="w-100"/>
                    <h6>Jeans</h6>
                </div>
                
                
            </Slider>
    </div>
    
   )
}
export default HomeCat;