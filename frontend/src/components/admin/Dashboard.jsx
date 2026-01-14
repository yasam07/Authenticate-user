import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
// import api from '../services/api'

const Dashboard = () => {

    const navigate = useNavigate();

    const handleLogout = async () => {
        try{
            //Call API logout to invalidate token
            // await api.post("/logout");

            //remove token from localstorage
            localStorage.removeItem("token");

            alert("Logout successful!");
            navigate("/login");
        } catch(err) {
            console.log(err.response.data);
            alert(err.response?.data?.message || "Logout failed");
        }
    };
    
  return (
    <>
        <div className="container my-5">
            <h2><strong>Dashboard</strong></h2>
            <div className="row my-3">
                <div className="col-md-3 ">
                    <div className="card shadow">
                        <div className="card-body ">
                            <div className="dashboard-link">
                                <Link>Dashboard</Link>
                            </div>
                            <div className="dashboard-link">
                                <button className="btn btn-primary" onClick={handleLogout}>Logout</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-9 mx-auto">This is dashboard</div>
            </div>
        </div>
    
    </>
  )
}

export default Dashboard