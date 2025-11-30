import React from 'react'
import { Link } from 'react-router-dom'
function Appheader() {
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-md-12'>
                    <nav class="navbar bg-body-tertiary">
                        <div class="container-fluid">
                            <a class="navbar-brand">Navbar</a>
                            <form class="d-flex" role="search">
                                <input class="form-control me-2" type="search" placeholder="Search" />
                                <button class="btn btn-outline-success" type="submit">Search</button>
                            </form>
                        </div>
                    </nav>
                </div>
            </div>
        </div>
    )
}

export default Appheader
