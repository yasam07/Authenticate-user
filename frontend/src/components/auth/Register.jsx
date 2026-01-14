import React from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const Register = () => {

    const {
        register,
        handleSubmit,
        watch,
        formState: {errors},
        } = useForm();
    
        const navigate = useNavigate();
   
    const password = watch("password");
      

    const onSubmit = async (data) => {
        try{
            const res = await api.post("/register",{
                name: data.name,
                email: data.email,
                password: data.password,
                password_confirmation: data.confirm_password,
            });
            console.log("Registration successful:", res.data);
            alert(res.data.message);
            navigate("/login")

        } catch(err) {
            console.log(err.response.data);
            alert(err.response?.data?.message || "Registration failed");
        }

        

    };

  return (
    <>
        <div className="container d-flex justify-content-center">
                <form action="" onSubmit={handleSubmit(onSubmit)}>
                        <div className="card shadow my-5 register">
                            <div className="card-body">
                                <h3><strong>Register</strong></h3>

                                <div className="my-4">
                                    <label htmlFor="name">Name:</label><br/>
                                    <input 
                                        {
                                            ...register("name",
                                                {
                                                    required: "Name is required"
                                                }
                                            )
                                        }
                                        type="text" 
                                        id='name' 
                                        placeholder='Name' 
                                        className='form-control'
                                    />
                                    {errors.name && <p className='text-danger'>{errors.name.message}</p>}

                                </div>

                                <div className="my-4">
                                    <label htmlFor="email">Email:</label><br/>
                                    <input 
                                        {
                                            ...register("email",
                                                {
                                                    required : "Email is required", 
                                                    pattern : {
                                                        value: /\S+@\S+\.\S+/,
                                                        message: "Enter a valid email address",
                                                    }
                                                }
                                            )
                                        }
                                        type="email" 
                                        id='email' 
                                        placeholder='Email' 
                                        className='form-control'
                                    />

                                    {errors.email && <p className='text-danger'>{errors.email.message}</p> }

                                </div>
                                <div className="my-4">
                                    <label htmlFor="password">Password:</label><br/>
                                    <input
                                        {
                                            ...register("password",{
                                                required: "Password is required",
                                                minLength: {
                                                    value: 6,
                                                    message: "Password must be at least 6 characters"
                                                }
                                            })
                                        }
                                        type="password"
                                        id='password'
                                        placeholder='Password'
                                        className='form-control'
                                    />

                                    {errors.password && <p className='text-danger'>{errors.password.message}</p>}
                                </div>
                                <div className="my-4">
                                    <label htmlFor="confirm_password">Confirm Password:</label><br/>
                                    <input
                                        {
                                            ...register("confirm_password",
                                                {
                                                    required: "You must confirm the password",
                                                    validate: (value) => value === password || "Passwords do not match",
                                                }
                                            )
                                        }
                                        type="password"
                                        id='confirm_password'
                                        placeholder='Confirm Password'
                                        className='form-control'
                                    />

                                    {errors.confirm_password && <p className='text-danger'>{errors.confirm_password.message}</p>}
                                </div>
                                
                                <div className='mt-4 d-flex justify-content-between'>
                                    <button type="submit" className="btn btn-primary">Register</button>
                                    <p className=''>Already have an account? <Link to="/login">Login</Link></p>
                                </div>
                            </div>
                        </div>
                </form>
        </div>
    </>
  )
}

export default Register