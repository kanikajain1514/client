import React, { Fragment } from 'react'



import { Outlet } from 'react-router-dom'
import Appheader from './Appheader'
import Appsidebar from './Appsidebar'
import Homepage from './Homepage'


function Dashboard() {
  return (

<>
    <Appheader/>
   <div className='container-fluid'>
    <div className='row'>
      <div className='col-md-2'>
       <Appsidebar/>
      </div>
      <div className='col-md-10'>
        <Homepage/>
        
      </div>
    </div>
   </div>
   </>
  )
}


    

export default Dashboard
