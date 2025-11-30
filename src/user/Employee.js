import React, { useEffect, useState } from 'react'
import axios, { Axios } from 'axios'

function Employee() {
    const [datalist,updatedatalist]=useState([])

    const myallemp = ()=>{

        axios('https://dummyjson.com/users').then((u)=>{
            console.log(u.data.users);
            updatedatalist(u.data.users);



        })
    }
    useEffect(()=>{
        myallemp();

    },[])
  return (
    <div className='container-fluid'>
        <div className='row'>
             <div className='col-md-12 mt-4'>
                <h5 className='p-2'>List of employee</h5>
                <table class="table table-bordered border-primary">
                    <thead>
                        <tr>
             <th>id</th>
             <th>username</th>
             <th>last name</th>
             <th>email</th>
             <th>contact</th>
             <th>age</th>
             </tr>
             </thead>
             <tbody>
                {datalist.map((e)=>{
                    return(
                        <tr>
                            <th scope="row">{e.id}</th>
                            <td>{e.username}</td>
                            <td>{e.username}</td>
                            <td>{e.username}</td>
                            <td>{e.username}</td>
                        </tr>
                    )
                })}
             </tbody>
           </table>

        </div>
        </div>
      
    </div>
  )
}

export default Employee
