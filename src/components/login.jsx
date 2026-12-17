import { useState } from 'react'
import './login.css'
import { Link } from 'react-router-dom';
export const LoginForm =()=>{
    const[user,setUser] = useState({
        email :"",
    })
    const onHandleChange =(e)=>{
        const{name ,value}  = e.target ;
        setUser({...user,[name]: value});
    };
    const submitForm =(e)=>{
        e.preventDefault();
        console.log(user);
    }
    const newForm = (e) =>{
        e.preventDefault();
    }
    return(
        <>
        <div className='login-nav'>
             <Link to="/">
            <div className="netflix-logo" 
             ><img/></div>
             </Link>
        </div>
        <div className="container">
                <form onSubmit={submitForm}>
                    <h1 className='log-heading'>Enter your info to sign in</h1>
                    <h3>Or get started with a new account.</h3>
                    <div className="inp">
                        <label htmlFor="Email"></label>
                        <input 
                        className='input'
                        type="email"
                       name = "email"
                        required
                        placeholder="Email or Phone Number"
                        value={setUser.email}
                        onChange={onHandleChange}
                         />
                    </div>
                
                    <div className="btn-submit">
                        <button className='button' onSubmit={submitForm}><p>Continue</p></button>
                    </div>
                    <a href="#">Forget Email</a>
                   
                </form>
                <p className="captcha" >This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
        </div>
        </>
    )
}