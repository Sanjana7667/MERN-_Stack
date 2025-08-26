import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import Home from "./Pages/Home";
import { createContext } from 'react';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';
import Footer from "./Components/Footer";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductDetails from "./Pages/ProductDetails";
import ProductModal from "./Components/ProductModal";
import Cart from "./Components/Cart";
import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import CategoryAdd from "./Pages/CategoryAdd";
import CategoryList from "./Pages/CategoryList";
import ProductList from "./Pages/ProductList";
import ProductUpload from "./Pages/ProductUpload";
import Dashboard from "./Pages/Dashboard";
import Sidebar from "./Components/Sidebar";
import Header2 from "./Components/Header2";
import ProductDet from "./Pages/ProductDet";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Navigations from "./Components/Header/Navigations";
import Header from "./Components/Header";


const MyContext = createContext();

function App() {
  const [isOpenProductModal, setisOpenProductModal] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [isHeaderFooterShow,setisHeaderFooterShow]=useState(true);
  const [isToggleSidebar,setIsToggleSidebar]=useState(false);
  const [isLogin,setIsLogin]=useState(false);
  const [isHideSidebarAndHeader,setIsHideSidebarAndHeader]=useState(false);

  useEffect(() => {
    getCountry('https://countriesnow.space/api/v0.1/countries/');
  }, []);

  const getCountry = async (url) => {
    try {
      const res = await axios.get(url);
      setCountryList(res.data.data);
      console.log(res.data.data);
    } catch (error) {
      console.error('Error fetching countries:', error);
    }
  };

  const viewProductDetails = (id) => {
    setisOpenProductModal(true);
  };

  const closeProductModal = () => {
    setisOpenProductModal(false);
  };
  
  // Combine all values and functions you want to share in the context
  const contextValues = {
    countryList,
    selectedCountry,
    setSelectedCountry,
    isOpenProductModal,
    viewProductDetails,
    closeProductModal,
    isHeaderFooterShow,
    setisHeaderFooterShow,
    isLogin,
    setIsLogin,
    isToggleSidebar,
     setIsToggleSidebar,
    
  };

  return (
    <BrowserRouter>
      <MyContext.Provider value={contextValues}>
      <Header/>
    
     
       <div className={`content ${isHideSidebarAndHeader===true && 'full'} ${isToggleSidebar===true? 'toggle':''}`}>
        <Routes>
          <Route path="/" exact={true} element={<Home />} />
          <Route exact={true} path="/product/:id" element={<ProductDetails/>}/>
          <Route exact={true} path="/cart" element={<Cart/>}/>
          <Route exact={true} path="/signIn" element={<SignIn/>}/>
          <Route exact={true} path="/signUp" element={<SignUp/>}/>
          <Route exact={true} path="/add" element={<CategoryAdd/>}/>
          <Route exact={true} path="/product/details" element={<ProductDetails/>}/>
          <Route exact={true} path="/dashboard" element={<Dashboard/>}/>
          <Route exact={true} path="/upload" element={<ProductUpload/>}/>
          <Route exact={true} path="/catlist" element={<CategoryList/>}/>
          <Route exact={true} path="/productlist" element={<ProductList/>}/>
          <Route exact={true} path="/login" element={<Login/>}/>
          <Route exact={true} path="/register" element={<Register/>}/>
        </Routes>
        </div>
       
        {
            isHeaderFooterShow==true && <Footer />
       }
        
        {
          isOpenProductModal===true && <ProductModal closeProductModal={closeProductModal}/>
        }
                           
      </MyContext.Provider>
    </BrowserRouter>
  );
}

export default App;
export { MyContext };