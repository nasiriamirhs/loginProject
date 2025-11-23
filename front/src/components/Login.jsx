import React, { useEffect, useState } from 'react';
import styles from "./login.module.css";
import UserIcon from '../assets/user-rounded-svgrepo-com.svg?react'
import PassIcon from '../assets/password-minimalistic-svgrepo-com.svg?react'
import EyeOpen from '../assets/eye-svgrepo-com.svg?react'
import EyeClose from '../assets/eye-closed-svgrepo-com.svg?react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import cookie from 'js-cookie'

const Login = (props) => {
    const [isFA, setIsFA] = useState(props.isFa)
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()
    const loginAction = () => {
        axios.post("http://localhost:3000/login", {
            userName,
            password
        }, { withCredentials: true }).then((res) => {
            if(res.status == 200){
                navigate("/" , {replace : true})
            }
        }).catch((error) => {
            console.log(error)
        }
        )
    }


    useEffect(() => {
        if(cookie.get("token")){
            navigate("/" , {replace : true})
        }
    } , [])

    useEffect(() => {
        setIsFA(props.isFa)
    }, [props.isFa])

    if (isFA) {
        return (
            <div className={`${styles.container} fa rtl`}>

                <div className={styles.header}>
                    <h1 className={`${styles.title} faBold`}>ورود</h1>
                </div>
                <div className={styles.userContainer}>
                    <span>نام کاربری</span>
                    <div className={styles.userBox}>
                        <UserIcon className={styles.userIcon} />
                        <img src="../assets/user-rounded-svgrepo-com.svg" alt="" />
                        <input value={userName} onChange={(event) => { setUserName(event.target.value) }} type="text" name="userName" id={styles.userInput} placeholder='نام کاربری خود را وارد کنید' />
                    </div>
                </div>
                <div className={styles.passContainer}>
                    <span>رمز عبور</span>
                    <div className={styles.passBox}>
                        <PassIcon className={styles.passIcon} />
                        <input value={password} onChange={(event) => { setPassword(event.target.value) }} type={showPassword ? 'text' : 'password'} name="" id={styles.passInput} placeholder='رمز عبور خود را وارد کنید' />
                        <button className={styles.showBtn} type='button' onClick={() => { setShowPassword(!showPassword) }}>{showPassword ? <EyeClose className={styles.passShow} /> : <EyeOpen className={styles.passShow} />}</button>
                    </div>
                </div>
                <button className={styles.loginBtn} onClick={loginAction}>ورود</button>
            </div>
        );
    } else {
        return (
            <div className={styles.container}>

                <div className={styles.header}>
                    <h1 className={styles.title}>Login</h1>
                </div>
                <div className={styles.userContainer}>
                    <span className='ltr'>User name</span>
                    <div className={`${styles.userBox} ltr`}>
                        <UserIcon className={styles.userIcon} />
                        <img src="../assets/user-rounded-svgrepo-com.svg" alt="" />
                        <input value={userName} onChange={(event) => { setUserName(event.target.value) }} type="text" name="userName" id={styles.userInput} placeholder='Enter your User name' />
                    </div>
                </div>
                <div className={styles.passContainer}>
                    <span className='ltr'>Password</span>
                    <div className={`${styles.passBox} ltr `}>
                        <PassIcon className={styles.ltrIcon} />
                        <input value={password} onChange={(event) => { setPassword(event.target.value) }} type={showPassword ? 'text' : 'password'} name="" id={styles.passInput} placeholder='Enter your Password' />
                        <button className={styles.showBtn} type='button' onClick={() => { setShowPassword(!showPassword) }}>{showPassword ? <EyeClose className={styles.passShow} /> : <EyeOpen className={styles.passShow} />}</button>
                    </div>
                </div>
                <button className={styles.loginBtn} onClick={loginAction}>Login</button>
            </div>
        );

    };
};

export default Login;