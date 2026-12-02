import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from '../styles/Footer.module.css';

const Footer = () => {
  const controls = useAnimation();
  const { ref, inView } = useInView({
    triggerOnce: true,  // Animation will trigger only once when it comes into view
    threshold: 0.1,     // Percentage of the element that must be in view before triggering
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.5, // Smooth duration
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      ref={ref}
      className={styles.footer_main_container}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
    >
      <motion.div className={styles.footer_main_boxs} variants={itemVariants}>
        <h1>Research</h1>
        <p>Overview</p>
        <p>Index</p>
        <p>Store</p>
      </motion.div>
      <motion.div className={styles.footer_main_boxs} variants={itemVariants}>
        <h1>Products</h1>
        <p>Riplet</p>
        <p>Api</p>
        <p>Neuro Engine</p>
      </motion.div>
      <motion.div className={styles.footer_main_boxs} variants={itemVariants}>
        <h1>Terms & Conditions</h1>
        <p>Individual Policy</p>
        <p>Start up's Policy</p>
        <p>Coporate Policy</p>
      </motion.div>
      <motion.div className={styles.footer_main_boxs} variants={itemVariants}>
        <h1>Information</h1>
        <p>Founder</p>
        <p>Director</p>
        <p>Legal Notice</p>
      </motion.div>
      <motion.div className={styles.footer_main_boxs} variants={itemVariants}>
        <h1>Company</h1>
        <p>India</p>
        <p>Branches</p>
        <p>Services</p>
      </motion.div>
      <motion.div className={styles.footer_main_boxs} variants={itemVariants}>
        <h1>Research</h1>
        <p>Overview</p>
        <p>Index</p>
        <p>Store</p>
      </motion.div>
      <motion.div className={styles.footer_main_bar} variants={itemVariants}>
        Riplet © 2024
      </motion.div>
    </motion.div>
  );
};

export default Footer;
