import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Chip from '@mui/material/Chip';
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
import React, { useEffect, useState, useRef } from "react";
import { Rating } from '@mui/material';
import Button from '@mui/material/Button';
import { fetchDataFromApi, postData } from '../../utils/api';
import { MyContext } from '../../App';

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

const ProductUpload = () => {
    const [categoryVal, setcategoryVal] = useState('');
    const [catData, setCatData] = useState([]);
    const [productImagesArr, setproductImagesArr] = useState([]);
    const [brandVal, setbrandVal] = useState('');
    const [isFeaturedValue, setisFeaturedValue] = useState(false);
    const [ratingsValue, setRatingsValue] = useState(1);
    const productImages = useRef();

    useEffect(() => {
        window.scrollTo(0,0);
        fetchDataFromApi('/api/category/').then((res) => {
            setCatData(res);
        })
    }, []);

    const [formFields, setFormFields] = useState({
      name: '',
      description: '',
      images: [],
      brand: '',
      price: 0,
      oldprice: 0,
      category: '',
      countInStock: 0,
      rating: 0,
      isFeatured: false,
    });

    const handleChangeCategory = (event) => {
      setcategoryVal(event.target.value);
      setFormFields(prevFields => ({
        ...prevFields,
        category: event.target.value
      }));
    };

    const handleChangeBrand = (event) => {
        setbrandVal(event.target.value);
    };

    const handleChangeisFeaturedValue = (event) => {
        setisFeaturedValue(event.target.value);
        setFormFields(prevFields => ({
          ...prevFields,
          isFeatured: event.target.value
        }));
    };
    
    const addProductImages = () => {
      if (productImages.current.value.trim()) {
        setproductImagesArr(prevArray => [...prevArray, productImages.current.value]);
        productImages.current.value = "";
      }
    };

    const inputChange = (e) => {
      const value = e.target.type === 'number' ? Number(e.target.value) : e.target.value;
      setFormFields(prevFields => ({
        ...prevFields,
        [e.target.name]: value
      }));
    };

    const addProduct = async (e) => {
      e.preventDefault();
      try {
        const dataToSubmit = {
          ...formFields,
          images: productImagesArr
        };
        const response = await postData('/api/products/create', dataToSubmit);
        if (response) {
          alert('The product is created.');
          // Optionally reset form here if needed
        }
      } catch (error) {
        console.error('Error creating product:', error);
        alert('Error creating product. Please try again.');
      }
    };

    return(
        <div className="right-content w-100">
            <div className="card shadow border-0 w-100 flex-row p-4">
                <h5 className="mb-0">Product Upload</h5>
                <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs_">
                    <StyledBreadcrumb component="a" href="#" label="Dashboard" icon={<HomeIcon fontSize="small" />} />
                    <StyledBreadcrumb component="a" href="#" label="Products" icon={<HomeIcon fontSize="small" />} />
                    <StyledBreadcrumb href="#" label="Product Upload" icon={<HomeIcon fontSize="small" />} />
                </Breadcrumbs>
            </div>
            <form className="form" onSubmit={addProduct}>
                <div className="row">
                    <div className="col-sm-9">
                        <div className="card p-4">
                            <h5 className="pt-3 pl-3">Basic Information</h5>
                            <div className="form-group">
                                <h6>PRODUCT NAME</h6>
                                <input type="text" name="name" onChange={inputChange}/>
                            </div>
                            <div className="form-group">
                                <h6>DESCRIPTION</h6>
                                <textarea rows={5} cols={10} name="description" onChange={inputChange}/>
                            </div>
                            <div className="form-group">
                                <h6>PRODUCT IMAGES</h6>
                                <div className="position-relative inputBtn">
                                    <input type="text" ref={productImages} style={{paddingRight:'100px'}} name="images"/>
                                    <Button className="bg-purple text-white" onClick={addProductImages}>Add</Button>
                                </div>
                            </div>
                            <div className="form-group position-relative">
                                <h6>PRODUCT STOCK</h6>
                                <input type="number" name="countInStock" onChange={inputChange}/>
                            </div>
                            <div className="row">
                                <div className="col">
                                    <div className="form-group">
                                        <h6>REGULAR PRICE</h6>
                                        <input type="number" name="oldprice" onChange={inputChange}/>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="form-group">
                                        <h6>DISCOUNT PRICE</h6>
                                        <input type="number" name="price" onChange={inputChange}/>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col">
                                    <FormControl fullWidth>
                                        <InputLabel id="category-select-label">Category</InputLabel>
                                        <Select
                                            labelId="category-select-label"
                                            id="category-select"
                                            value={categoryVal}
                                            onChange={handleChangeCategory}
                                            label="Category"
                                            displayEmpty
                                        >
                                            {catData?.categoryList?.map((cat, index) => (
                                                <MenuItem key={index} value={cat.id}>
                                                    {cat.name}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </div>
                                <div className="col">
                                    <h6>BRAND</h6>
                                    <input type="text" name="brand" onChange={inputChange} />
                                </div>
                            </div>
                            <div className="row pt-4">
                                <div className="col">
                                    <FormControl fullWidth>
                                        <InputLabel id="category-select-label">Is Featured</InputLabel>
                                        <Select
                                            labelId="category-select-label"
                                            id="category-select"
                                            label="Is Featured"
                                            value={isFeaturedValue}
                                            onChange={handleChangeisFeaturedValue}
                                            displayEmpty
                                        >
                                            <MenuItem value="">
                                                <em>None</em>
                                            </MenuItem>
                                            <MenuItem value={true}>True</MenuItem>
                                            <MenuItem value={false}>False</MenuItem>
                                        </Select>
                                    </FormControl>
                                </div>
                                <div className="col">
                                    <div className="row pl-0">
                                        <div className="form-group">
                                            <h6>RATING</h6>
                                            <Rating
                                                name="simple-controlled"
                                                value={ratingsValue}
                                                onChange={(event,newValue) => {
                                                    setRatingsValue(newValue);
                                                    setFormFields(prevFields => ({
                                                        ...prevFields,
                                                        rating: newValue
                                                    }));
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <br/>
                            <Button type="submit" className="btn-lg bg-purple text-white">
                                <FaCloudUploadAlt/> PUBLISH AND VIEW
                            </Button>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="stickyBox">
                            <div className="imgGrid d-flex" id="imgGrid">
                                {productImagesArr?.map((image,index) => (
                                    <div className='img' key={index}>
                                        <img src={image} alt='image' className='w-100'/>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ProductUpload;