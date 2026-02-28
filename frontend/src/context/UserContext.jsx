import { useContext, useEffect } from "react";
import { createContext } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";
import { server } from "../main";

const UserContext = createContext();

export const UserContextProvider = ({children})=>{
    const [user,setUser]=useState([]);
    const [isAuth,setIsAuth]=useState(false);
    const [btnLoading,setBtnLoading]=useState(false);
    const [loading,setLoading]=useState(true);
    async function loginUser(email,password,navigate,fetchMyCourse){
        setBtnLoading(true);
        try {
            const {data} =await axios.post(`${server}/api/user/login`,{email,password})

            toast.success(data.message);
            localStorage.setItem("token",data.token);
            setUser(data.user);
            setIsAuth(true);
            setBtnLoading(false);
            navigate("/");
            fetchMyCourse();
        } catch (error) {
            setBtnLoading(false);
            setIsAuth(false);
            toast.error(error.response?.data?.message || "Login failed. Please try again.");
            
        }
    }

    async function registerUser(name,email,password,navigate){
        setBtnLoading(true);
        try {
            const {data} =await axios.post(`${server}/api/user/register`,{name,email,password})

            toast.success(data.message);
            localStorage.setItem("activationToken",data.activationToken);
            
            setBtnLoading(false);
            navigate("/verify");
        } catch (error) {
            setBtnLoading(false);
            toast.error(error.response?.data?.message || "Registration failed. Please try again.");
            
        }
    }

    async function verifyOtp(otp,navigate) {
        const activationToken = localStorage.getItem("activationToken");
        setBtnLoading(true);
        try {
            const { data } = await axios.post(`${server}/api/user/verify`, { otp,activationToken });
            toast.success(data.message);
            localStorage.removeItem("activationToken");
            setBtnLoading(false);
            navigate("/login");
        } catch (error) {
            setBtnLoading(false);
            toast.error(error.response?.data?.message || "Registration failed. Please try again.");
        }
    }
    async function fetchUser(){
        try {
            const {data}=await axios.get(`${server}/api/user/me`,{
                headers:{
                    token: localStorage.getItem("token"),
                }
            })
            setIsAuth(true);
            setUser(data.user);
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.log(error);
            
        }
    }

    useEffect(()=>{
        fetchUser();

    },[])

    return <UserContext.Provider value={{user,setUser,isAuth,setIsAuth,loginUser,btnLoading,loading,registerUser,verifyOtp}}>
        {children}
        <Toaster/>
    </UserContext.Provider>  

}
export const UserData = () => useContext(UserContext);