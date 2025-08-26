import Button from '@mui/material/Button';
import { MdDashboard } from "react-icons/md";
import { FaProductHunt } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa6";
import { FiShoppingCart } from "react-icons/fi";
import { MdMessage } from "react-icons/md";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { MyContext } from '../../App';
const Sidebar = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [isToggleSubmenu, setIsToggleSubmenu] = useState(false);
    const context=useContext(MyContext)
    const isOpenSubmenu = (index) => {
        // If clicking the same tab, toggle the submenu
        if (activeTab === index) {
            setIsToggleSubmenu(!isToggleSubmenu);
        } else {
            // If clicking a different tab, set the new active tab and open its submenu
            setActiveTab(index);
            setIsToggleSubmenu(true);
        }
    };

    return (
        <div className="sidebar">
            <ul>
                <li>
                    <Link to="/">
                    <Button className={`w-100 ${activeTab===0 ? 'active':''}`}>
                        <span className='icon'><MdDashboard/></span>
                         Dashboard
                        <span className='arrow'><FaAngleRight/></span>
                    </Button>
                    </Link>
                </li>
                <li>
                    <Button 
                        className={`w-100 ${activeTab===1 ? 'active':''}`} 
                        onClick={()=>isOpenSubmenu(1)}
                    >
                        <span className='icon'><FaProductHunt /></span>
                         Products
                        <span className='arrow'><FaAngleRight/></span>
                    </Button>
                    {activeTab === 1 && isToggleSubmenu && (
                        <div className="submenuWrapper">
                            <ul className="submenu">
                                <li><Link to="#">Product List</Link></li>
                                <li><Link to="/product/details">Product View</Link></li>
                                <li><Link to="/product/upload">Product Upload</Link></li>
                            </ul>
                        </div>
                    )}
                </li>
                <li>
                    <Link to="/">
                    <Button className={`w-100 ${activeTab===2 ? 'active':''}`} onClick={()=>isOpenSubmenu(2)}>
                        <span className='icon'><FiShoppingCart /></span>
                         Orders
                        <span className='arrow'><FaAngleRight/></span>
                    </Button>
                    </Link>
                </li>
                <li>
                    <Link to="/">
                    <Button className={`w-100 ${activeTab===3 ? 'active':''}`} onClick={()=>isOpenSubmenu(3)}>
                        <span className='icon'><MdMessage /></span>
                         Messages
                        <span className='arrow'><FaAngleRight/></span>
                    </Button>
                    </Link>
                </li>
                <li>
                    <Link to="/">
                    <Button className={`w-100 ${activeTab===4 ? 'active':''}`} onClick={()=>isOpenSubmenu(4)}>
                        <span className='icon'><FaBell /></span>
                         Notifications
                        <span className='arrow'><FaAngleRight/></span>
                    </Button>
                    </Link>
                </li>
                <li>
                    <Link to="/">
                    <Button className={`w-100 ${activeTab===5 ? 'active':''}`} onClick={()=>isOpenSubmenu(5)}>
                        <span className='icon'><IoSettingsSharp /></span>
                         Settings
                        <span className='arrow'><FaAngleRight/></span>
                    </Button>
                    </Link>
                </li>
            </ul>
            <br/>
            <div className="logoutWrapper">
                <div className="logoutBox">
                <Button variant="contained">Logout</Button>
            </div>
            </div>
        </div>
    )
}

export default Sidebar;