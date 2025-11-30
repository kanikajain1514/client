
import React,{useEffect,useState} from 'react'
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

 export default function Detailpage() {
     const {id} = useParams();

     const [user, updateuser] = useState({})

    const singleuser = async () => {
        await axios.get(`https://server-fvd7.onrender.com/singleuser/${id}`).then((u) => {
            console.log(u);
            updateuser(u.data.singleuser[0])
        })
    }

    useEffect(() => {
        singleuser();
    }, [])


  return (
    <div className='container'>
        <div className='row'>
            <div className='col'>
                <div className='card shadow p-4 mt-3'>
                    <h1 className='bg-dark text-white p-2'>user Details Page  <Link to="/dashboard" className=" btn btn-danger float-end">Back</Link></h1>
                   
                    <h1>user Id: {id}</h1>
                    <h3>user firstname  : {user.firstname}</h3>
                    <h3>user lastname: {user.lastname}</h3>
                    <h3>user state : {user.state}</h3>
                    <h3>user city: {user.city}</h3>
                    <h3>user zip: {user.zip}</h3>
                   

                </div>
            </div>
        </div>
    </div>
  )

}

