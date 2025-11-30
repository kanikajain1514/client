import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter,Route, Routes } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "./css/global.css"
import 'bootstrap/dist/css/bootstrap.min.css';
import Registration from './user/Registration';
import Welcome from './Welcome';
import Login from './user/Login';
import Homepage from './sharecomponent/Homepage';
import Apperror from './sharecomponent/Apperror'
import Employee from './user/Employee';


import Dashboard from './sharecomponent/Dashboard';
import Appheader from './sharecomponent/Appheader';
import Useredit from './sharecomponent/Useredit';
import Detailpage from './sharecomponent/Detailpage';




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Welcome/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Register' element={<Registration/>}/>
        <Route path='*' element={<Apperror/>}/>
        <Route path='/Dashboard' element={<Dashboard/>}/>
        <Route path='/homepage' element={<Homepage/>}/>
        <Route path='/employee' element={<Employee/>}/>
        <Route path='/Appheader' element={<Appheader/>}/>
        <Route path='/dashboard/editpage/:id' element={<Useredit/>}/>
        <Route path='/dashboard/detailspage/:id' element={<Detailpage/>}/>

      


        
        
                
      </Routes>
     </BrowserRouter>
    </React.StrictMode>
);

