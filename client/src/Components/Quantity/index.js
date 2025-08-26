import Button from '@mui/material/Button';
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import {useState} from 'react';
import { BsCartFill } from "react-icons/bs";
const Quantity=()=>{
const [inputVal,setInputVal]=useState(1);
const minus=()=>{
    if(inputVal>1){
       setInputVal(inputVal-1);
    }
}
const plus=()=>{
    setInputVal(inputVal+1);
}
    return(
        <div className="outerquantity">
           <div className="innerquantiy">
            <Button className="minus" onClick={minus}><FaMinus /></Button>
            <input type="text" value={inputVal}/>
            <Button className="plus" onClick={plus}><FaPlus /></Button>
          </div>
       
    </div>
    )
}
export default Quantity;