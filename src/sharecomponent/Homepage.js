import React, { useEffect, useState } from 'react'
import { FaUsers } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { FaUserEdit } from "react-icons/fa";
import { TiUserDelete } from "react-icons/ti";
import { MdOutlinePreview } from "react-icons/md";
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

function Homepage() {

    const [user, updateuser] = useState([])


    const getusers = async () => {
        await axios.get(`https://server-fvd7.onrender.com/alluser`).then((u) => {
            console.log(u);
            updateuser(u.data.datalist)
        })
    }


    useEffect(() => {
        getusers();
    }, [])


const deleterecord = (id)=>
{
    console.log(id);
    axios.delete(`http://localhost:5600/recorddelete/${id}`).then((d)=>{
        toast.success(d.data.msg,{autoClose:2000,theme:"dark"});
        getusers();
    })
}
  


    return (
        <div className='container-fluid'>
            <div className='row'>
                <div className='col-md-3 mt-4'>
                    <div class="card shadow bg-primary text-white">
                        <div class="card-body">
                            <h5 class="card-title">Total Employee</h5>
                            <h1>50</h1>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mt-4'>
                    <div class="card shadow bg-warning text-white">
                        <div class="card-body">
                            <h5 class="card-title">Total Employee</h5>
                            <h1>50</h1>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mt-4'>
                    <div class="card shadow bg-info text-white">
                        <div class="card-body">
                            <h5 class="card-title">Total Female</h5>
                            <h1>50</h1>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mt-4'>
                    <div class="card shadow bg-danger text-white">
                        <div class="card-body">
                            <h5 class="card-title">Total Male</h5>
                            <h1>50</h1>
                        </div>
                    </div>
                </div>
                <div className='col-md-8 mt-4'>
                    <div class="card shadow bg-dark text-white p-3">
                        <h3>graph</h3>
                    </div>
                </div>
                <div className='col-md-4 mt-4'>
                    <div class="card shadow bg-dark text-white p-3">
                        <h3>graph</h3>
                    </div>
                </div>

                <div className='col-md-12 mt-4'>
                    <div class="card shadow bg-light p-3">
                        <h5 className='p-2'> <FaUsers /> List of Employee </h5>
                        <ToastContainer/>
                        <table class="table table-bordered border-primary">
                            <thead>
                                <tr>
                                    <th scope="col">id</th>
                                    <th scope="col">Firstname</th>
                                    <th scope="col">lasstname</th>
                                    <th scope="col">username</th>
                                    <th scope="col">city</th>
                                    <th scope="col">state</th>
                                    <th scope="col">action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {user.map((d) => {
                                    return (
                                        <tr key={d._id}>
                                            <th scope="row">{d._id}</th>
                                            <td>{d.firstname}</td>
                                            <td>{d.lastname}</td>
                                            <td>{d.city}</td>
                                            <td>{d.state}</td>
                                            <td>{d.zip}</td>
                                            <td>
                                                <Link to={"editpage/"+d._id} class="badge p-2 ms-2 text-bg-warning" title='edit'> <FaUserEdit /> </Link>
                                                <span class="badge p-2 ms-2 text-bg-danger" onClick={()=>{deleterecord(d._id)}}> <TiUserDelete /> </span>
                                                <Link to={"detailspage/"+d._id} class="badge p-2 ms-2 text-bg-primary"> <MdOutlinePreview /> </Link>

                                            </td>
                                        </tr>
                                    )
                                })}


                            </tbody> 
                        </table>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Homepage