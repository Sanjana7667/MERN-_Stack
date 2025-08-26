import Button from '@mui/material/Button';
import { MdDashboard } from "react-icons/md";
import { FaProductHunt } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa6";
import { FiShoppingCart } from "react-icons/fi";
import { MdMessage } from "react-icons/md";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { MdOutlineMenu } from 'react-icons/md';
import { MdMenuOpen } from 'react-icons/md';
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
                    <Link to="/dashboard">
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
                                <li><Link to="/productlist">Product List</Link></li>
                                <li><Link to="/product/details">Product View</Link></li>
                                <li><Link to="/upload">Product Upload</Link></li>
                            </ul>
                        </div>
                    )}
                </li>
                <li>
                    <Button 
                        className={`w-100 ${activeTab===2 ? 'active':''}`} 
                        onClick={()=>isOpenSubmenu(2)}
                    >
                        <span className='icon'><FaProductHunt /></span>
                         Category
                        <span className='arrow'><FaAngleRight/></span>
                    </Button>
                    {activeTab === 2 && isToggleSubmenu && (
                        <div className="submenuWrapper">
                            <ul className="submenu">
                                <li><Link to="/catlist">Category List</Link></li>
                                <li><Link to="/add">Add a Category</Link></li>
                            </ul>
                        </div>
                    )}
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