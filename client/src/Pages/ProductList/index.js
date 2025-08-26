import React, { useState } from "react";
import { FaCircleUser } from "react-icons/fa6";
import { BsCart3 } from "react-icons/bs";
import { GiShoppingBag } from "react-icons/gi";
import { GiStarsStack } from "react-icons/gi";
import { FaArrowTrendUp } from "react-icons/fa6";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { FaEye } from "react-icons/fa";
import Button from '@mui/material/Button';
import { IoPencil } from "react-icons/io5";
import { MdDelete} from 'react-icons/md';
import Pagination from '@mui/material/Pagination';
import { Link } from "react-router-dom";

const ProductList = () => {
    const [showBy, setShowBy] = useState('');
    const [catBy, setCatBy] = useState('');
    const [brandBy, setBrandBy] = useState('');
    const [searchBy, setSearchBy] = useState('');

    return (
        <div className="container-fluid">
            
            <div className="card shadow border-0 p-3 mt-4">
                <h5>Product List</h5>
                <div className="row cardFilters mt-3">
                    <div className="col-md-3">
                        <h4>SHOW BY</h4>
                        <FormControl size="small" className="w-100">
                            <Select
                                onChange={(e) => setShowBy(e.target.value)}
                                value={showBy}
                                displayEmpty
                                inputProps={{'aria-label':'Without label'}}
                                className="w-100"
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </FormControl>
                    </div>
                    <div className="col-md-3">
                        <h4>CATEGORY BY</h4>
                        <FormControl size="small" className="w-100">
                            <Select
                                onChange={(e) => setCatBy(e.target.value)}
                                value={catBy}
                                displayEmpty
                                inputProps={{'aria-label':'Without label'}}
                                className="w-100"
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </FormControl>
                    </div>
                    <div className="col-md-3">
                        <h4>BRAND BY</h4>
                        <FormControl size="small" className="w-100">
                            <Select
                                onChange={(e) => setBrandBy(e.target.value)}
                                value={brandBy}
                                displayEmpty
                                inputProps={{'aria-label':'Without label'}}
                                className="w-100"
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </FormControl>
                    </div>
                    <div className="col-md-3">
                        <h4>SEARCH BY</h4>
                        <FormControl size="small" className="w-100">
                            <Select
                                onChange={(e) => setSearchBy(e.target.value)}
                                value={searchBy}
                                displayEmpty
                                inputProps={{'aria-label':'Without label'}}
                                className="w-100"
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </FormControl>
                    </div>
                </div>
                <div className="table-responsive mt-3">
                    <table className="table table-bordered v-align">
                        <thead className="thead-dark">
                            <tr>
                                <th>UID</th>
                                <th>PRODUCT</th>
                                <th>CATEGORY</th>
                                <th>BRAND</th>
                                <th>PRICE</th>
                                <th>STOCK</th>
                                <th>RATING</th>
                                <th>ORDER</th>
                                <th>SALES</th>
                                <th>ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                        <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button><FaEye/></Button>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                      <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                      <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                      <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                      <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                      <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                      <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>

                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                      <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                       <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                       <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                    <tr>
                    <td>#1</td>
                    <td>
                    <div className="d-flex align-items-center productBox">
                      <div className="imgWrapper">
                        <div className="img">
                          <img src="https://images-na.ssl-images-amazon.com/images/I/61m4FmCWP9L._UL1200_.jpg" className="w-100"/>
                        </div>
                      </div>
                      <div className="inf pl-0">
                        <h6>Tops & Skirt set for Women</h6>
                    <p>Women's Exclusive Summer Top & Skirt Set for Female</p>
                    </div>
                    </div>
                    </td>
                    <td>Women</td>
                    <td>Richman</td>
                    <td>
                      <del className="old">$21.00</del>
                      <span className="new text-danger">$19.00</span>
                      </td>
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Link to={'/product/details'}><Button><FaEye/></Button></Link>
                        <Button><IoPencil/></Button>
                        <Button><MdDelete/></Button>
                      </div>
                    </td>
                    </tr>
                        </tbody>
                    </table>
                    <Pagination count={10} showFirstButton showLastButton />
                </div>
            </div>
        </div>
    );
}

export default ProductList;