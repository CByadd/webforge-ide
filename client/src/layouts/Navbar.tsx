import React from 'react';
import { useLocation } from 'react-router-dom';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const location = useLocation();

  const navbarVariants = {
    initial: {
      opacity: 0,
      y: -50,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const buttonVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const iconVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      className={styles.navbar}
      variants={navbarVariants}
      initial="initial"
      animate="animate"
    >
      <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1717274602/cloud-ide/Screenshot_2024-06-02_020522-removebg-preview_t8dqno.png" alt="logo" />
      {location.pathname !== '/login' ? (
        <motion.div className={styles.login_buttons} variants={navbarVariants}>
          <Link to={"/login"}>
            <motion.div variants={buttonVariants}>
              <Button className={styles.login_btn}>Log in</Button>
            </motion.div>
          </Link>
          <Link to={"/login"}>
            <motion.div variants={buttonVariants}>
              <Button className={styles.signup_btn}>Sign Up</Button>
            </motion.div>
          </Link>
        </motion.div>
      ) : (
        <Link to={"/"}>
          <motion.div className={styles.icon} variants={iconVariants}>
            <img src="https://img.icons8.com/?size=100&id=86527&format=png&color=000000" alt="icon" className={styles.home_icon}/>
          </motion.div>
        </Link>
      )}
    </motion.div>
  );
};

export default Navbar;