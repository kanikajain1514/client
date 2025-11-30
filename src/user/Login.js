import React from 'react'
import { ToastContainer,toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';   
import { useForm } from 'react-hook-form';



function Login() {
  const mynav=useNavigate();
  const {register,handleSubmit,formState: { errors }} = useForm()

   
  

  const myform=async(fv)=>  {                       //fv ke ander data jayga ,fv ki jagah kuvh bhi le skte h
      await axios.post(`https://server-fvd7.onrender.com/userlogin`,fv).then((d)=>{
        console.log(d);
        if(d.data.status===251)
        {
          toast.success(d.data.msg,{autoClose:2000,theme:"dark",position:"top-left"});
          setTimeout(()=>{
            mynav("/dashboard");
          },2000)
        
      }
      if(d.data.status===231)
      {
        toast.error(d.data.msg,{autoClose:2000,theme:"dark",position:'top-left'});
      }
    })
  }

  return (
    <form onSubmit={handleSubmit(myform)}>


    <div className='parent'>
      <div className='box'>
        <div className='first'>
          
            <div className='heading'>
              <h1>Login Page</h1>
            </div>
            <div class="mb-3 text-white ">
              <div className="form-label">Email address</div>
              <input type="email" class="form-control"   {...register("Email Address")} /> 
              <ToastContainer/>
            </div>
            <div class="mb-3">
              <div class="form-label">Password</div>
              <input type="password" class="form-control"  {...register("Password")} />  
              {errors.email && <p className='text-danger'>email is required</p>}
            </div>
            <div class="mb-3 form-check">
              <input type="checkbox" class="form-check-input" {...register("checkbox")} />
              <div for="exampleCheck1">Check me out</div>
              {errors.pass && <p className='text-danger'>password is required</p>}
            </div>
            <div class="d-grid  gap-2 col-6 mx-auto shadow" >
              <button type="submit" class="btn btn-primary " >Submit</button>
              <Link to='/Register' className=' ms-5  text-white'>Registration</Link>
            </div>

          
        </div>

      </div>
      






    </div>
    </form>
























  );
}
export default Login
