'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styles from '../styles';
import { staggerContainer, textVariant } from '../utils/motion';

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section ref={ref} className={`${styles.yPaddings}`}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.25 }}
        className={`${styles.innerWidth2} mx-auto flex flex-col items-center text-center`}
      >
        {/* Title */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <motion.h1
            variants={textVariant(1.1)}
            className={styles.heroHeading}
          >
            Metaverse
          </motion.h1>
          <motion.div
            variants={textVariant(1.2)}
            className="flex flex-row items-center justify-center"
          >
            <h1 className={styles.heroHeading}> Ma</h1>
            <div className={styles.heroDText} />
            <h1 className={styles.heroHeading}> A</h1>
          </motion.div>
        </div>

        {/* Cover Image full width, center, zoom, parallax */}
        <motion.div
          style={{ y }}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'tween', duration: 1, delay: 0.3 }}
          className="relative w-full flex items-center justify-center lg:-mt-[30px] md:-mt-[18px] -mt-[15px]"
        >
          <img
            src="/cover.png"
            alt="cover"
            className="w-full max-w-[1200px] h-[500px] object-cover rounded-xl z-10 relative"
          />

          <a href="#explore">
            <div className="absolute bottom-[-40px] right-[40px] z-10">
              <motion.img
                src="/stamp.png"
                alt="stamp"
                className="sm:w-[155px] w-[100px] sm:h-[155px] h-[100px] object-contain"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 7, repeatType: 'loop' }}
              />
            </div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
