import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify'


function Useredit() {
  const mynav = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();


  const { id } = useParams();

  const [user, updateuser] = useState({})

  const singleuser = async () => {
    await axios.get(`http://localhost:5600/singleuser/${id}`).then((u) => {
      console.log(u);
      updateuser(u.data.singleuser[0])
    })
  }

  useEffect(() => {
    singleuser();
  }, [])





  const myform = async (d) => {
    console.log(d,"test")
    await axios.patch(`https://server-fvd7.onrender.com/updateuser/${id}`, d).then((r) => {
      console.log(r);

      if (r.data.status === 251) {
        toast.success(r.data.msg, { autoClose: 2000, theme: 'dark', postion: 'top-left' });
        setTimeout(() => {
          mynav("/dashboard");

        }, 2000);
      }
    })
  }
  const updatestate = (e) => {
    const { name, value } = e.target;
    updateuser((a) => {
      return {
        ...a,
        [name]: value
      }
    })
  }
  return (
    <form onSubmit={handleSubmit(myform)}>
      <div className='bg-container'>
        <div className='box2'>
          <div className='col-md-9 ms-5 '>

            <h1>Edit Page</h1>

            <div class="row g-2">
              <div class="col-md-8 text-white">
                <label for="validationDefault01" class="form-label">First name</label>
                <input type="text" class="form-control" id="validationDefault01"  {...register("firstname")} value={user.firstname} on onInput={updatestate} />
                {errors.firstname && <p className='text-danger'>full name is required</p>}
              </div>
              <ToastContainer></ToastContainer>

              <div class="col-md-4 text-white text-white">
                <label for="validationDefault02" class="form-label">Last name</label>
                <input type="text" class="form-control" id="validationDefault02"  {...register("lastname")} value={user.lastname} onInput={updatestate} />
                {errors.lastname && <p className='text-danger'>last name is required</p>}
              </div>
              <div class="col-md-4 text-white">
                <label for="validationDefaultUsername" class="form-label">Username</label>
                <div class="input-group">
                  <span class="input-group-text">@</span>
                  <input type="text" class="form-control" aria-describedby="inputGroupPrepend2" {...register("username")} value={user.lastname} onInput={updatestate} />
                  {errors.username && <p className='text-danger'>user name is required</p>}
                </div>
              </div>
              <div class="col-md-6 text-white">
                <label for="validationDefault03" class="form-label">City</label>
                <input type="text" class="form-control"  {...register("city")} value={user.city} onInput={updatestate} />
                {errors.city && <p className='text-danger'>city is required</p>}
              </div>
              <div class="col-md-3 text-white">
                <label for="validationDefault04" class="form-label">State</label>
                <div class="form-select"  {...register("state")} value={user.state} onInput={updatestate} />
                <option selected disabled value="">Choose...</option>
                <option>...</option>
                {errors.state && <p className='text-danger'>state is required</p>}
              </div>
            </div>
            <div class="col-md-3 text-white">
              <label for="validationDefault05" class="form-label">Zip</label>
              <input type="text" class="form-control" {...register("zip")} value={user.zip} onInput={updatestate} />
              {errors.zip && <p className='text-danger'>zip is required</p>}
            </div>
            <div class="col-12 text-white">
              <div class="form-check">
                <input class="form-check-input" type="checkbox" required />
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

    </form>




  )
}



export default Useredit
