import React, { useState } from 'react';
import Login from './Login';
import styles from './mainDiv.module.css'
import Signup from './Signup';

const MainDiv = (props) => {
    const [isLogin, setIsLogin] = useState(false)
    // بعدا بکنش ترو 
    const changeLogState = () => {
        setIsLogin(!isLogin)
    }
    if (props.isFa) {
        return (
        <div className={styles.MainDiv}>
            <Login isFa = {props.isFa}/>
            <Signup isFa = {props.isFa} />
            {isLogin ? <div className={`${styles.cover} ${styles.onLog} fa`}>
                <h1 className={styles.H}>به اکانت خود وارد شوید</h1>
                <p className={styles.P}>اکانت ندارید؟</p>
                <button className={styles.B} onClick={changeLogState}>ثبت نام</button>
            </div> : <div className={`${styles.cover} ${styles.onSign} fa`}>
                <h1 className={styles.H}>حساب کاربری بسازید</h1>
                <p className={styles.P}>اکانت دارید؟</p>
                <button className={styles.B} onClick={changeLogState}>ورود</button>
            </div>}
        </div>
    )
    } else {
        return (
        <div className={styles.MainDiv}>
            <Login isFa = {props.isFa}/>
            <Signup isFa = {props.isFa}/>
            {isLogin ? <div className={`${styles.cover} ${styles.onLog}`}>
                <h1 className={styles.H}>login to your accout</h1>
                <p className={styles.P}>don't have one?</p>
                <button className={styles.B} onClick={changeLogState}>Sign up</button>
            </div> : <div className={`${styles.cover} ${styles.onSign}`}>
                <h1 className={styles.H}>make an Account</h1>
                <p className={styles.P}>you got one ?</p>
                <button className={styles.B} onClick={changeLogState}>Login</button>
            </div>}
        </div>
    );
    }
};

export default MainDiv;