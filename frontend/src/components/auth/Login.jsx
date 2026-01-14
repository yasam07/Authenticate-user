import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import api from '../services/api'

const Login = () => {

    const {
        handleSubmit,
        register,
        formState:{errors},
    } = useForm();

    const navigate = useNavigate();

    const onSubmit = async (data) => {
        try{
            //send login request to backend
            const res = await api.post("/login",{
                email: data.email,
                password: data.password,
            });

            //store token in localstorage
            localStorage.setItem("token",res.data.token);

            alert(res.data.message || "Login Successful!");

            //redirect to dashboard
            navigate("/dashboard");
        } catch (err){
            console.log(err.response.data);
             alert(err.response?.data?.message || "Login failed");
        }
        
    }

  return (
      <>
        <div className="container d-flex justify-content-center">
                <form action="" onSubmit={handleSubmit(onSubmit)}>
                        <div className="card shadow my-5 login">
                            <div className="card-body p-4">
                                <h3><strong>Login</strong></h3>

                                <div className="mb-3">
                                    <label htmlFor="email">Email:</label><br/>
                                    <input
                                        {
                                            ...register("email",
                                                {
                                                    required: "Email is required",
                                                    pattern:{
                                                        value: /\S+@\S+\.\S+/,
                                                        message: "Enter a valid email address",
                                                    }
                                                }
                                            )
                                        }
                                        type="email"
                                        name='email'
                                        id='email'
                                        placeholder='Email'
                                        className='form-control'
                                    />

                                    {errors.email && <p className='text-danger'>{errors.email.message}</p>}
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="password">Password:</label><br/>
                                    <input
                                        {
                                            ...register("password",
                                                {
                                                    required: "Enter your password",
                                                    minLength:{
                                                        value:6,
                                                        message:"Your password must be atleast 6 characters"
                                                    }
                                                }
                                            )
                                        }
                                        type="password"
                                        name='password' 
                                        id='password' 
                                        placeholder='Password' 
                                        className='form-control'
                                    />

                                    {errors.password && <p className='text-danger'>{errors.password.message}</p>}
                                </div>
                                
                                <div className='mt-4 d-flex justify-content-between align-items-center'>
                                <button to="#" className="btn btn-primary">Login</button>
                                <p className=''>Don't have an account? <Link to="/">Register</Link></p>
                                </div>
                            </div>
                        </div>
                </form>
        </div>
    </>
  )
}

export default Login