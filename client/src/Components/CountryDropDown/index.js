import React from 'react';
import Button from '@mui/material/Button';
import { FaAngleDown } from "react-icons/fa";
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import Dialog from '@mui/material/Dialog';
import { FaSearch } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import {useState} from 'react';
import { TransitionProps } from '@mui/material/transitions';
import {useContext, useEffect} from 'react';
import {MyContext} from '../../App';
const Transition = React.forwardRef(function Transition(props,ref){
    
    return <Slide direction="up" ref={ref} {...props} />;
  });
  
const CountryDropDown=()=>{
    const [isOpenModal, setisOpenModal] = useState(false);
    const [selectedTab, setSelectedTab] = useState(null);
    const [countryList, setcountryList] = useState([]);

    const context = useContext(MyContext);
    const selectCountry=(index,country)=>{
        setSelectedTab(index);
        setisOpenModal(false);
        context.setSelectedCountry(country);
    }
    useEffect(()=>{
       setcountryList(context.countryList);
    },[])
    const filterList=(e)=>{
        const keyword=e.target.value.toLowerCase();
        if(keyword!==""){
        
            const list=countryList.filter((item)=>{
            return item.country.toLowerCase().includes(keyword);
        });
            setcountryList(list);
        }
        else{
         setcountryList(context.countryList);
        }
    
}
 return(
    <>
    <Button className="countryDrop" onClick={()=>setisOpenModal(true)}>
        <div className="info d-flex flex-column">
            <span className='label'>Your Location</span>
    
            <span className='name'>{context.selectedCountry!==""? context.selectedCountry:'Select Location'}<span class="ml-auto"><FaAngleDown/></span></span>
              
        </div>
    </Button>
    <Dialog open={isOpenModal} onClose={()=>setisOpenModal(false)} className="locationmodel" TransitionComponent={Transition}> 
       <h4 className="mb-0">Choose your delivery location</h4>
        <p>Enter your address and we will specify the offer for your area.</p>
        <Button className="close_" onClick={()=>setisOpenModal(false)}><IoMdClose /></Button>
        <div className="headerSearch">
            <input type='text' placeholder='Search for your area..' onChange={filterList}/>
            <Button><FaSearch/></Button>
        </div>
        <ul className="countryList">
            {
             countryList?.length!==0 && countryList?.map((item,index)=>{
            return (
                <li key={index}><Button onClick={()=>selectCountry(index,item.country)} className={`${selectedTab === index ? 'active' : ''}`}>{item.country}</Button></li>
            )
           })
           }
        </ul>
    </Dialog>
       
      
    </>
 )
}
export default CountryDropDown;