import React from 'react';
import "./login.css";

const Login = ({setPage}) => {
    return (
        <div className='signup'>
            <div className="head">Welcome back </div>
            <div className="subhead">sign in with your account</div>
            <div className="inputBox">
                <label htmlFor="email">Email</label>
                <input type="text" id='email' placeholder='you@email.com' />
            </div>
            <div className="inputBox">
                <label htmlFor="pass">Password</label>
                <input type="password" id='pass' placeholder='••••••••' />
            </div>
            <button className='submitBtn'>Sign in</button>
            <div className="minText">Don't have a account? <span className='link' onClick={() => setPage(false)}>Sign up</span></div>
        </div>
    )
}

export default Login
