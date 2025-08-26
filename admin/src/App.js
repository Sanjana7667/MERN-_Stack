import { BrowserRouter, Route, Routes} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Dashboard from './Pages/Dashboard';
import Header from './Components/Header';
import Sidebar from './Components/Sidebar';
import { createContext, useEffect, useState } from 'react';
import Login from './Pages/Login';
import Register from './Pages/Register';
import ProductDetails from './Pages/ProductDetails';
import ProductUpload from './Pages/ProductUpload';
import CategoryAdd from './Pages/CategoryAdd';
import ProductList from './Pages/ProductList';
import CategoryList from './Pages/CategoryList';
const MyContext=createContext();
function App() {
  const [isToggleSidebar,setIsToggleSidebar]=useState(false);
  const [isLogin,setIsLogin]=useState(false);
  const [isHideSidebarAndHeader,setIsHideSidebarAndHeader]=useState(false);
  const values={
     isToggleSidebar,
     setIsToggleSidebar,
     isLogin,
     setIsLogin,
     isHideSidebarAndHeader,
     setIsHideSidebarAndHeader
     
  }
 
  return (
    <BrowserRouter>
    <MyContext.Provider value={values}>
      {  
       isHideSidebarAndHeader!==true &&
         <Header/>
      }
    <div className="main d-flex">
      {
        isHideSidebarAndHeader!==true &&
        <div className={`sidebarWrapper ${isToggleSidebar===true? 'toggle':''}`}>
          <Sidebar/>
       </div>
      }
     
    <div className={`content ${isHideSidebarAndHeader===true && 'full'} ${isToggleSidebar===true? 'toggle':''}`}>
      <Routes>
      <Route path="/" exact={true} element={<Dashboard/>}/>
      <Route path="/dashboard" exact={true} element={<Dashboard/>}/>
      <Route path="/login" exact={true} element={<Login/>}/>
      <Route path="/register" exact={true} element={<Register/>}/>
      <Route path="/product/details" exact={true} element={<ProductDetails/>}/>
      <Route path="/product/upload" exact={true} element={<ProductUpload/>}/>
      <Route path="/product/list" exact={true} element={<ProductList/>}/>
      <Route path="/category/list" exact={true} element={<CategoryList/>}/>
      <Route path="/category/add" exact={true} element={<CategoryAdd/>}/>
      

      </Routes>
      </div>
      </div>
      </MyContext.Provider>
      </BrowserRouter>

  );
}

export default App;
export {MyContext}
