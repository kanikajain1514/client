import React from 'react'

import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import {toast,ToastContainer} from 'react-toastify'


function Registration() {
  const mynav = useNavigate();
  const { register, handleSubmit,formState:{errors} } = useForm();

  const myform =async (d) => {
    await axios.post(`https://server-fvd7.onrender.com/registoruser`,d).then((r)=>{
      console.log(r);
      if(r.data.status===330)
      {
        toast.error(r.data.msg,{autoClose:2000,theme:'dark',position:'top-left'});
      }
      if(r.data.status===256)
      {
        toast.success(r.data.msg,{autoClose:2000,theme:'dark',position:'top-left'});
        setTimeout(()=>{
          mynav("/login");
        },2000);
      }


    })
  }
  return (
    <form onSubmit={handleSubmit(myform)}>
    <div className='bg-container'>
      <div className='box2'>
        <div className='col-md-9 ms-5 '>

          <h1>Registration</h1>

          <div class="row g-2">
            <div class="col-md-8 text-white">
              <label for="validationDefault01" class="form-label">First name</label>
              <input type="text" class="form-control"   {...register("firstname")} />
              {errors.firstname && <p className='text-danger'>full name is required</p>}
            </div>
            <ToastContainer></ToastContainer>
            
            <div class="col-md-4 text-white text-white">
              <label for="validationDefault02" class="form-label">Last name</label>
              <input type="text" class="form-control"   {...register("lastname")} /> 
              {errors.lastname && <p className='text-danger'>last name is required</p>}
            </div>
            <div class="col-md-4 text-white">
              <label for="validationDefaultUsername" class="form-label">Username</label>
              <div class="input-group">
                <span class="input-group-text">@</span>
                <input type="text" class="form-control"  aria-describedby="inputGroupPrepend2" {...register("username")} />
                {errors.username && <p className='text-danger'>user name is required</p>}
              </div>
            </div>
            <div class="col-md-6 text-white">
              <label for="validationDefault03" class="form-label">City</label>
              <input type="text" class="form-control"  {...register("city")} />
            </div>
            <div class="col-md-3 text-white">
              <label for="validationDefault04" class="form-label">State</label>
              <select class="form-select"  {...register("state")} >
                <option selected disabled value="">Choose...</option>
                <option>...</option>
              </select>
            </div>
            <div class="col-md-3 text-white">
              <label for="validationDefault05" class="form-label">Zip</label>
              <input type="text" class="form-control" {...register("zip")} />
                </div>
            <div class="col-12 text-white">
              <div class="form-check">
                <input class="form-check-input" type="checkbox" value="" id="invalidCheck2" required />
                <label class="form-check-label" for="invalidCheck2">
                  Agree to terms and conditions
                </label>
              </div>
            </div>

            <div class="d-grid  col-6 mx-auto shadow"></div>
            <button type="submit" class="btn btn-primary ">Submit</button>
            <Link to='/register' className='  text-white'>login</Link>

          </div>

        </div>
        </div>
        </div>
        </form>




        )
}

        export default Registration
