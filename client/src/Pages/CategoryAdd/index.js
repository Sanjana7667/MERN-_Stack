import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { emphasize,styled } from '@mui/material/styles';
import DashboardBox from "../Dashboard/Components/dashboardBox";
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import { FaCloudUploadAlt } from "react-icons/fa";
import React, { useState } from "react";
import { Rating } from '@mui/material';
import Button from '@mui/material/Button';
import { fetchDataFromApi } from '../../utils/api';
import { postData } from '../../utils/api';
import { useNavigate } from 'react-router-dom';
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

 
const CategoryAdd=()=>{
    const [isLoading,setIsLoading]=useState(false);
    const [error_,setError]=useState(false);
    const [formFields,setFormFields]=useState({
      name:'',
      images:[],
      color:''
    });
    const addImgUrl=(e)=>{
      const arr=[];
      arr.push(e.target.value);
      setFormFields(()=>(
        {
          ...formFields,
           [e.target.name]:arr
        }))
    }
    const history=useNavigate();
    const changeInput=(e)=>{
        setFormFields(()=>(
          {
            ...formFields,
             [e.target.name]:e.target.value
          }
        ))
    }
    const addCategory=(e)=>{
      e.preventDefault();
      setIsLoading(true);
      
      // Add validation logic before submission
      if (formFields.name && formFields.images.length > 0 && formFields.color) {
        postData('/api/category/create',formFields); //whatever we enter in the form fields gets uploaded to the database
        setIsLoading(false);
        history('/category/list');
      } else {
        setError(true);
        setIsLoading(false);
      }
    }
  
    return(
        
        <div className="right-content w-100">
      <div className="card shadow border-0 w-100 flex-row p-4">
    <h5 className="mb-0">Add Category</h5>
    <Breadcrumbs
      aria-label="breadcrumb"
      className="ml-auto breadcrumbs_"
    >
      <StyledBreadcrumb
        component="a"
        href="#"
        label="Dashboard"
        icon={<HomeIcon fontSize="small" />}
      />
       <StyledBreadcrumb
        component="a"
        href="#"
        label="Category"
        icon={<HomeIcon fontSize="small" />}
      />
      <StyledBreadcrumb
        href="#"
        label="Add Category"
        icon={<HomeIcon fontSize="small" />}
      />
    </Breadcrumbs>
  </div>
  <form className="form" onSubmit={addCategory}>
  <div className="row">
    <div className="col-sm-12">
       <div className="card p-4">
          <h5 className="pt-3 pl-3">Basic Information</h5>
          {error_ === true && <p className="text-danger pl-3">Please fill all the fields</p>}
           <div className="form-group">
            <h6>Category Name</h6>
            <input type="text" name="name" onChange={changeInput}/>
           </div>
           <div className="form-group">
            <h6>Image Url</h6>
            <input type="text" name="images" onChange={addImgUrl}/>
           </div>
           <div className="form-group">
            <h6>Color</h6>
            <input type="text" name="color" onChange={changeInput}/>
           </div>
           
           <br/>
           <Button type="submit" className="btn-lg btn-primary"><FaCloudUploadAlt />{isLoading===true?<CircularProgress color="inherit" className="ml-3 loader"/>:'PUBLISH AND VIEW '}</Button>
        </div>
        </div>
     </div>
  </form>
  </div>
    )
}
export default CategoryAdd;