import React, { useState } from 'react';
import MainDiv from './components/MainDiv';
import styles from './LP.module.css'
import Language from './assets/language-svgrepo-com.svg?react'
const Login = () => {
    const [isFa , changeIsFa] = useState(true)
    const click = () => {
        changeIsFa(!isFa)
    }
    return (
        <div className={styles.LP}>
            <MainDiv isFa={isFa}/>
            <button className= {styles.langBtn} onClick={click}><Language className={styles.langIcon} /></button>
        </div>
    );
};

export default Login;