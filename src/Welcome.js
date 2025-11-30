import React from 'react'
import { Link } from 'react-router-dom';


function Welcome() {
  return (
    <div className='container   '>
      <div className='row justify-content-center '>
      <div className='col-md-12'>
          
            


            <div className='row text-center '>
              



              <div className='col-12 text-primary fw-bolder text-center mt-3 fs-1'>Choose Account Type</div>


              <Link to='Login' className='col-md-6'>
                
                
                    <div class="card w-50 m-4 ms-auto shadow">
                      <img src="https://static.vecteezy.com/system/resources/previews/014/624/545/original/man-avatar-icon-flat-vector.jpg" class="card-img-top" alt="..." />
                      <h5 class="card-title text-primary text-center">User Management</h5>
                    
                  </div>
                  
              
              </Link>

              <div className='col-md-6 '>
              
                <div className="card w-50 m-4 shadow">
                  <img src="https://static.vecteezy.com/system/resources/previews/000/439/863/original/vector-users-icon.jpg" alt="..." />
                  <h5 class="card-title text-primary text-center">Admin Management</h5>
                </div>
              </div>
              </div>
          </div>
        
              

            </div>
          </div>
          
        
      
    











  )
}

export default Welcome
