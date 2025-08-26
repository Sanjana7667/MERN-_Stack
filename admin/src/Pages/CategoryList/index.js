import React, { useEffect, useState } from "react";
import CircularProgress from '@mui/material/CircularProgress';
import { FaCircleUser } from "react-icons/fa6";
import { BsCart3 } from "react-icons/bs";
import { GiShoppingBag } from "react-icons/gi";
import { GiStarsStack } from "react-icons/gi";
import { FaArrowTrendUp } from "react-icons/fa6";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

import { FaEye } from "react-icons/fa";
import Button from '@mui/material/Button';
import { IoPencil } from "react-icons/io5";
import { MdDelete} from 'react-icons/md';
import Pagination from '@mui/material/Pagination';
import { Link } from "react-router-dom";
import { deleteData, editData, fetchDataFromApi } from "../../utils/api";

const CategoryList = () => {
    const [page,setPage]=useState(1);
    const [isLoading,setIsLoading]=useState(false);
     const [catData, setCatData]=useState([]);
     const [open, setOpen] = useState(false);
     const [editFields,setEditFields]=useState({});
     const [editId,setEditId]=useState(null);
     const [formFields,setFormFields]=useState({
           name:'',
           images:[],
           color:''
        });
     useEffect(()=>{
        window.scrollTo(0,0);
        fetchDataFromApi('/api/category/').then((res)=>{
            setCatData(res);
            console.log(res);
        })
     },[]);
     const editCategory=(id)=>{
        setFormFields({
            name:'',
            images:'',
            color:''
        });
        setOpen(true);
        setEditId(id);
        fetchDataFromApi(`/api/category/${id}`).then((res)=>{
            setFormFields({
                name:res.name,
                images:res.images,
                color:res.color
            });
            console.log(res);
        })
     }
     const handleClose = () => {
        setOpen(false);
      };
      const addImgUrl=(e)=>{
        const arr=[];
        arr.push(e.target.value);
        setFormFields(()=>(
          {
            ...formFields,
             [e.target.name]:arr
          }))
      }
      const changeInput=(e)=>{
          setFormFields(()=>(
            {
              ...formFields,
               [e.target.name]:e.target.value
            }
          ))
      }
    const categoryEditFun=(e)=>{
        e.preventDefault();
        setIsLoading(true);
        editData(`/api/category/${editId}`,formFields).then((res)=>{
            fetchDataFromApi('/api/category/').then((res)=>{
                setCatData(res);
                
                setOpen(false);
                setIsLoading(false);
            })
        })
    }
    const deleteCat=(id)=>{

        deleteData(`/api/category/${id}`).then(res=>{
            fetchDataFromApi('/api/category').then((res)=>{
                setCatData(res);
              
            })
        })
    }
    const handleChange=(event,value)=>{
      fetchDataFromApi(`/api/category?page=${value}`).then((res)=>{
        setCatData(res);
      })
    };
    return (
        <div className="container-fluid">
            
            <div className="card shadow border-0 p-3 mt-4">
                <h5>Category List</h5>
                <div className="ml-auto d-flex align-items-center"><Link to="/category/add"><Button className="btn-primary">Add Category</Button></Link></div>
                <div className="table-responsive mt-3">
                    <table className="table table-bordered v-align">
                        <thead className="thead-dark">
                            <tr>
                                <th>UID</th>
                                <th style={{width:'300px'}}>IMAGE</th>
                                <th>CATEGORY</th> 
                                <th>COLOR</th>
                                <th>ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                 catData?.categoryList?.length!==0 && catData?.categoryList?.map((item,index)=>{
                                    return(
                                        <tr key={index}>
                                        <td><span>#{index+1}</span></td>
                                        <td>
                                        <div className="d-flex align-items-center productBox">
                                          <div className="imgWrapper">
                                            <div className="img">
                                              <img src={item.images[0]} className="w-100"/>
                                            </div>
                                          </div>
                                         
                                        </div>
                                        </td>
                                        <td>{item.name}</td>
                                        <td>{item.color}</td>
                                        <td>
                                        <div className="actions d-flex align-items-center">
                                        
                                            <Button onClick={()=>editCategory(item.id)}><IoPencil/></Button>
                                            <Button onClick={()=>deleteCat(item.id)}><MdDelete/></Button></div>
                                        </td>
                                        </tr>
                                    )
                                })
                            }

                        </tbody>
                    </table>
                    
                    <Pagination count={catData?.totalPages} showFirstButton showLastButton onChange={handleChange}/>
                </div>
            </div>
            <Dialog
            open={open}
            onClose={handleClose}
            PaperProps={{
            component: 'form',
            onSubmit: (event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              const formJson = Object.fromEntries(formData.entries());
              const email = formJson.email;
              console.log(email);
              handleClose();
            },
          }}
        >
          <DialogTitle>Edit Category</DialogTitle>
          <form>
          <DialogContent>
            
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="name"
              label="Category Name"
              type="text"
              fullWidth
              value={formFields.name}
              onChange={changeInput}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              id="images"
              name="images"
              label="Category Image"
              type="text"
              fullWidth
              value={formFields.images}
              onChange={addImgUrl}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              id="color"
              name="color"
              label="Category Color"
              type="text"
              fullWidth
              value={formFields.color}
              onChange={changeInput}
            />
            
          </DialogContent>
          </form>
          <DialogActions>
            <Button onClick={handleClose} variant="outlined" className="btn-primary">Cancel</Button>
            <Button type="button" onClick={categoryEditFun} variant="contained" className="btn-primary">{isLoading===true?<CircularProgress color="inherit" className="ml-3 loader"/>:'Submit'}</Button>
          </DialogActions>
        </Dialog>
        </div>

    );
}

export default CategoryList;