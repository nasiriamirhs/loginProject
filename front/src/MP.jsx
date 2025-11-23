import React, { useEffect, useState } from 'react';
// import styles from './MP.module.css'
import MainDiv from './components/MainDiv';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


const MP = () => {

    const [nameUser , setNameUser] = useState()
    const nav = useNavigate()
    useEffect(() => {
            if(!Cookies.get("token")) {
        nav("/login")
    }
    try {
        axios.get("http://localhost:3000/me" , {withCredentials : true}).then((res) => {
            setNameUser(res.data.nameUser)
        })
    } catch (err) {
        
    }
    } , [])

    const logOutAction = () => {
        Cookies.remove("token")
        nav("/login" , {replace : true})
    }
    const [response , setResponse] = useState()
    
    const getAction = () => {
        axios.get("http://localhost:3000/login" , {withCredentials : true}).then((res) => {
            
            setResponse(res.data)
        })
    }

    return (
        <div>
            <h1>{`نام کاربری شما "${nameUser}"`}</h1>
           <button onClick={getAction}>get users</button>
           {response ? response.map((data) => {
            return <h1>{data.name}</h1>
           }): <p>کلیک کن برای دریافت لیست کاربران</p>}
           <button onClick={logOutAction}>خروج</button>
        </div>
    );
};

export default MP;