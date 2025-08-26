import { Link } from "react-router-dom";
import {useState} from "react";
import { MdOutlineFavorite } from "react-icons/md";
import { FaComment } from "react-icons/fa";
import * as React from 'react';
import logo from '../../assets/images/dslogo.png';
import Button from '@mui/material/Button';
import { MdMenuOpen } from 'react-icons/md';
import { IoShieldHalfSharp } from 'react-icons/io5';
import Avatar from '@mui/material/Avatar';
import { MdOutlineMenu } from 'react-icons/md';
import SearchBox from "../SearchBox";
import { MdOutlineLightMode } from 'react-icons/md';
import { MdDarkMode } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaRegBell } from "react-icons/fa6";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import { useContext} from 'react';
import { MyContext } from "../../App";
const Header2=()=>{
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [isOpennotificationDrop, setisOpennotificationDrop] = useState(null);
  const openMyAcc = Boolean(anchorEl);
  const openNotifications = Boolean(isOpennotificationDrop);
  const context=useContext(MyContext)
  const handleToggleMyAccDrop = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleCloseMyAccDrop = () => {
    setAnchorEl(null);
  };

  const handleToggleNotificationsDrop = (event) => {
    setisOpennotificationDrop(isOpennotificationDrop ? null : event.currentTarget);
  };

  const handleClosenotificationsDrop = () => {
    setisOpennotificationDrop(null);
  };

  return(
    <header className="d-flex align-items-center part1">
      <div className="container-fluid w-100">
        <div className="row d-flex align-items-center w-100">
          <div className="col-sm-2 part1">
            <Link to={'/'} className="d-flex align-items-center logo">
              <img src={logo} width={55} height={70}/>
              <span className="ml-2">EACTIVA</span>
            </Link>
          </div>
          <div className="col-sm-3 d-flex align-items-center part2 pl-4">
            <Button className="rounded-circle mr-3" onClick={()=>context.setIsToggleSidebar(!context.isToggleSidebar)}>
               {
                context.isToggleSidebar===false ?  <MdMenuOpen/> : <MdOutlineMenu/>
               }
            </Button>
            <SearchBox/>
          </div>
          <div className="col-sm-6 d-flex align-items-center justify-content-end part3">
            <Button className="rounded-circle mr-3"><MdOutlineLightMode/></Button>
            <Button className="rounded-circle mr-3"><IoCartOutline/></Button>
            <Button className="rounded-circle mr-3"><MdOutlineMailOutline/></Button>
            <Button className="rounded-circle mr-3" onClick={handleToggleNotificationsDrop}><FaRegBell/>
            <Menu
              anchorEl={isOpennotificationDrop}
              className="notifications"
              id="notifications"
              open={openNotifications}
              onClose={handleClosenotificationsDrop}
              onClick={handleClosenotificationsDrop}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <div className="head pl-3 pb-0">
              <h6><b>Orders (10)</b></h6>
              </div>
              <Divider className="mb-2"/>
              <MenuItem onClick={handleClosenotificationsDrop} className="pb-0">
                <ListItemIcon>
                  <MdOutlineFavorite fontSize="25"/>
                </ListItemIcon>
                Mahmudul added to his favorite list - <b> Leather Belt Steve Madden </b> 
  
              </MenuItem>
              <p className="text-primary ml-4 pl-4 pt-0">few seconds ago</p>
              <MenuItem onClick={handleClosenotificationsDrop} className="pb-0">
                <ListItemIcon>
                  <FaComment fontSize="22"/>
                </ListItemIcon>
                Tanya left a comment to -<b> Dressni Breathable Female Dress </b>
              </MenuItem>
                <p className="text-primary ml-4 pl-4 pt-0">few seconds ago</p>
            </Menu>
            </Button>
            
            {
                 
                  context.isLogin!==true ? (
                    <Link to={'/login'}><Button>Sign In</Button></Link>
                  ) : (
                    <>
                      <Button onClick={handleToggleMyAccDrop}>
                        <div className="myAcc">
                          <div className="userImg pr-5">
                            <span className="rounded-circle">
                              <img 
                                src="https://marketplace.canva.com/EAFXS8-cvyQ/1/0/1600w/canva-brown-and-light-brown%2C-circle-framed-instagram-profile-picture-2PE9qJLmPac.jpg" 
                                width={50} 
                                height={50}
                              />
                            </span>
                          </div>
                        </div>
                      </Button>
                      <Menu
                        anchorEl={anchorEl}
                        id="account-menu"
                        open={openMyAcc}
                        onClose={handleCloseMyAccDrop}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                      >
                        <MenuItem onClick={handleCloseMyAccDrop}>
                          <ListItemIcon>
                            <PersonAdd fontSize="small" />
                          </ListItemIcon>
                          My Account
                        </MenuItem>
                        <MenuItem onClick={handleCloseMyAccDrop}>
                          <ListItemIcon>
                            <IoShieldHalfSharp/>
                          </ListItemIcon>
                          Reset Password
                        </MenuItem>
                        <MenuItem onClick={handleCloseMyAccDrop}>
                          <ListItemIcon>
                            <Logout fontSize="small" />
                          </ListItemIcon>
                          Logout
                        </MenuItem>
                      </Menu>
                      <Button className="col-sm-1 d-flex align-items-center justify-content-end part4">
                        <div className="userInfo">
                          <h6>Daniel F</h6>
                          <p>@danielf1234</p>
                        </div>
                      </Button>
                    </>
                  )
                }
            
            </div>
        </div>
      </div>
    </header>
  )
}
export default Header2;