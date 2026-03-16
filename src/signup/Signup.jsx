import React from 'react';
import "./signup.css";

const Signup = ({setPage}) => {
  return (
    <div className='signup'>
        <div className="head">Create account </div>
        <div className="subhead">Join us today</div>
        <div className="inputBox">
            <label htmlFor="name">Name</label>
            <input type="text" id='name' placeholder='John Doe' />
        </div>
        <div className="inputBox">
            <label htmlFor="email">Email</label>
            <input type="text" id='email' placeholder='you@email.com' />
        </div>
        <div className="inputBox">
                <label htmlFor="pass">Password</label>
                <input type="password" id='pass' placeholder='••••••••' />
            </div>
        <button className='submitBtn'>Sign up</button>
        <div className="minText">Already have a account? <span className='link' onClick={() => setPage(true)}>Sign in</span></div>
    </div>
  )
}

export default Signup
