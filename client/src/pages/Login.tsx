import { FC, useState } from 'react';
import styles from '../styles/Login.module.css';
import Footer from '../layouts/Footer';
import Navbar from '../layouts/Navbar';


interface LoginProps { }

const Login: FC<LoginProps> = ({ }) => {
    const [isSignUp, setIsSignUp] = useState(true);

    const toggleForm = () => {
        setIsSignUp(!isSignUp);
    }

    return (
        <div className={styles.login_maincontainer}>
            <video  className={styles.videobackground} autoPlay loop muted>
            <source src='https://res.cloudinary.com/dvmuf6jfj/video/upload/v1717301291/cloud-ide/Video_Compressor___Reduce_Video_File_Size_Online_1_nglltg.mp4' type='video/mp4' />
            </video>
            <div className={styles.overlay}>
                
            </div>
            <Navbar/>
            <section className={styles.login_mainbox}>
                <div className={`${styles.login_mainbox_a} ${isSignUp ? styles.login_mainbox_visible : styles.login_mainbox_hidden}`}>
                    <h2>Sign Up</h2>
                    <div className={styles.input_container}>
                        <input type="text" placeholder=' ' className={styles.input_field} />
                        <label className={styles.input_label}>Name</label>
                    </div>
                    <div className={styles.input_container}>
                        <input type="email" placeholder=' ' className={styles.input_field} />
                        <label className={styles.input_label}>Email</label>
                    </div>
                    <div className={styles.input_container}>
                        <input type="password" name="password" placeholder=' ' className={styles.input_field} />
                        <label className={styles.input_label}>Create a Password</label>
                    </div>
                    <button onClick={toggleForm} className={styles.login_mainbox_switch}>Already have an account? Log in</button>
                </div>
                <div className={`${styles.login_mainbox_input} ${!isSignUp ? styles.login_mainbox_visible : styles.login_mainbox_hidden}`}>
                    <h2>Log in</h2>
                    <div className={styles.input_container}>
                        <input type="email" placeholder=' ' className={styles.input_field} />
                        <label className={styles.input_label}>Email</label>
                    </div>
                    <div className={styles.input_container}>
                        <input type="password" name="password" placeholder=' ' className={styles.input_field} />
                        <label className={styles.input_label}>Password</label>
                    </div>
                    <span className={styles.login_mainbox_images}>
                        <img src="https://img.icons8.com/?size=100&id=V5cGWnc9R4xj&format=png&color=000000" alt='google' />
                        <img src="https://img.icons8.com/?size=256&id=16318&format=png" alt="gihtub"/>
                        <img src="https://www.vectorlogo.zone/logos/microsoft/microsoft-icon.svg" alt="microsoft"  />
                    </span>
                    <button onClick={toggleForm} className={styles.login_mainbox_switch}>Don't have an account? Sign Up</button>
                </div>
            </section>
            <Footer/>
        </div>
    );
}

export default Login;
