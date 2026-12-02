import { FC, useEffect, useState } from 'react';
import styles from '../styles/Home.module.css';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import intro from '../assets/replit_intro.json';
import Footer from '../layouts/Footer';
import Navbar from '../layouts/Navbar';
import Typewriter from 'typewriter-effect';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface HomeProps {}

const Home: FC<HomeProps> = ({ }) => {
  const languages = [
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", name: "javascript" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", name: "python" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", name: "css3" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg", name: "nodejs" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", name: "typescript" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", name: "react" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", name: "nextjs" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg", name: "vitejs" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", name: "html5" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const reviews = intro.reveiw;


  const [imageIndex, setImageIndex] = useState(0);



  const sectionAnimation = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.2 } }
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setCurrentIndex(prevIndex => (prevIndex + 1) % reviews.length);
          return 0;
        }
        return prev + 1;
      });
    }, 70); // 7 seconds / 100 = 70ms per increment

    return () => clearInterval(intervalId);
  }, [reviews.length]);

  const useStaggeredAnimation = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    useEffect(() => {
      if (inView) {
        controls.start('visible');
      }
    }, [controls, inView]);

    return { ref, controls };
  };
  

  return (
    <div className={styles.container}>
      <Navbar />
      <motion.section
        className={styles.hero_section}
        initial="hidden"
        animate="visible"
        variants={sectionAnimation}
      >
        <motion.h1 variants={itemAnimation}>
          Build software <span>faster</span>
          <Typewriter
            options={{
              strings: ['Just Don’t Think', 'Do Smart Not Hard'],
              autoStart: true,
              delay: 80,
              loop: true,
            }}
          />
        </motion.h1>
        <motion.p variants={itemAnimation}>
          Replit is an AI-powered software development & deployment platform for building, sharing, and shipping software fast.
        </motion.p>
        <div className={`${styles.btn_container} flex`}>
          <Link to={"/playground/123456"}>
            <Button style={{ padding: "14px 20px", background: "var(--highlight-color)", fontWeight: "500", fontSize: "0.9rem", borderRadius: "5px" }}>Start building</Button>
          </Link>
          <Button style={{ padding: "14px 20px", background: "var(--secondary-background)", fontWeight: "500", fontSize: "0.9rem", borderRadius: "5px", color: "var(--primary-color)" }}>Go to dashboard</Button>
        </div>
      </motion.section>

      <motion.section className={styles.replit_intro} initial="hidden" whileInView="visible" variants={sectionAnimation} viewport={{ once: true }}>
        <div className={styles.p_container}>
          {intro.para.map((para, index) => (
            <motion.p key={index} custom={index} variants={itemAnimation}>
              {para.description}
            </motion.p>
          ))}
        </div>
      </motion.section>

      <motion.section className={styles.tech_supported} initial="hidden" whileInView="visible" variants={sectionAnimation} viewport={{ once: true }}>
        <p>Our RIPLET Model, Can Support Various Infrastructure, edge cutting Technologies and using RIPLET we can build WEB-APPS in various Frameworks and Languages</p>
        <motion.div className={styles.tech_supported_svg_container} initial="hidden" whileInView="visible" variants={sectionAnimation} viewport={{ once: true }}>
          {languages.map((lang, index) => (
            <motion.img
              key={index}
              src={lang.src}
              alt={`${lang.name} icon`}
              style={{ width: '50px', height: '50px' }}
              className={lang.name === 'react' ? styles.react : ''}
              custom={index}
              variants={itemAnimation}
            />
          ))}
        </motion.div>
      </motion.section>

      <motion.section className={styles.workflow} initial="hidden" whileInView="visible" variants={sectionAnimation} viewport={{ once: true }}>
        <h2>Workflow</h2>
        <video src="https://res.cloudinary.com/dvmuf6jfj/video/upload/v1717016632/cloud-ide/fl_yul9mb.mp4" muted loop autoPlay></video>
        {intro.para.map((para, index) => (
          <motion.p key={index} custom={index} variants={itemAnimation}>
            {para.workflow}
          </motion.p>
        ))}
      </motion.section>

      <motion.section className={styles.limitation_container_bg} initial="hidden" whileInView="visible" variants={sectionAnimation} viewport={{ once: true }}>
        <h2>Limitation</h2>
        <ul className={styles.limitation_container}>
          {intro.lim.map((lim, index) => (
            <motion.li key={index} custom={index} variants={itemAnimation}>
              {lim.limitation}
            </motion.li>
          ))}
        </ul>
      </motion.section>

      <h1 className={styles.testimonial_maincontainer_heading}>Recent Deploys</h1>

      <motion.section className={styles.testimonial_maincontainer} initial="hidden" whileInView="visible" variants={sectionAnimation} viewport={{ once: true }}>
        {reviews.map((review, index) => (
          <div
            className={styles.testimonial_mainbox}
            style={{
              opacity: index === currentIndex ? 1 : 0,
              transition: 'opacity 0.5s ease-in-out',
            }}
            key={review.id}
          >
            <img src={review.image} alt="image" className={styles.testimonial_main_img} />
            <div className={styles.testimonial_data_text_box}>
              <span>
                <img src={review.profile} alt="profile" />
                <div>
                  <h1>{review.name}</h1>
                  <div className={styles.testimonial_mainbox_subtext}>
                    <p>{review.time}   |</p>
                    <p className={styles.testimonial_mainbox_subtext_email}>{review.email}</p>
                  </div>
                </div>
              </span>
              <p className={styles.testimonial_data_text_box_review}>{review.reveiw}</p>
            </div>

            <div className={styles.testimonial_data_text_box_tech}>
              <h2>Framework used</h2>
              <span className={styles.testimonial_data_text_box_tech_span}>
                <p>{review.apptech}</p>
                <img src={review.appicon} alt="icon" />
              </span>
            </div>
            {index === currentIndex && (
              <div className={styles.progressBarContainer}>
                <div
                  className={styles.progressBar}
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>
        ))}
      </motion.section>
      <Footer />
    </div>
  );
}

export default Home;
