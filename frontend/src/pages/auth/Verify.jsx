import React from 'react'
import "./auth.css";
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { UserData } from '../../context/UserContext';
const Verify = () => {
    const navigate=useNavigate();
    const [otp,setOtp]=useState("");
    const {verifyOtp,btnLoading}=UserData();
    const submitHandler=async(e)=>{
        e.preventDefault();
        console.log(otp);
        verifyOtp(Number(otp),navigate);
        
    }
  return (
    <div className="auth-page">
        <div className="auth-form">
            <h2>Verify Account</h2>
            <form onSubmit={submitHandler}>
                <label htmlFor='otp'>Otp</label>
                <input type="number" value={otp} onChange={(e)=>setOtp(e.target.value)} required/>
                <button className='common-btn' type='submit' disabled={btnLoading}>{btnLoading?"Please wait...":"Verify"}</button>
            </form>
            <p>
                Got to <Link to="/login">Login</Link> page
            </p>
        </div>
    </div>
  )
}

export default Verify