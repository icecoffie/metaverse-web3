'use client';

import { motion } from 'framer-motion';
import styles from '../styles';
import { TitleText, TypingText } from '../components';
import { staggerContainer, fadeIn } from '../utils/motion';

const World = () => (
  <section className={`${styles.paddings} relative z-10`}>
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto flex flex-col`}
    >
      <TypingText title="| People on the World" textStyles="text-center" />
      <TitleText
        title={(
          <>
            Track friends around you and invite them to play together in the same world
          </>
        )}
        textStyles="text-center"
      />

      <motion.div
        variants={fadeIn('up', 'tween', 0.3, 1)}
        className="relative mt-[40px] flex w-full h-[300px] sm:h-[450px] lg:h-[550px]"
      >
        <img src="/map.png" alt="map" className="w-full h-full object-cover" />

        {/* people-01 */}
        <motion.div
          className="group absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                     w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] lg:w-[90px] lg:h-[90px]
                     p-[3px] sm:p-[5px] lg:p-[6px] rounded-full bg-[#5d6680] cursor-pointer"
          whileHover="hover"
        >
          <motion.img
            src="/people-01.png"
            alt="people-01"
            className="w-full h-full rounded-full object-cover"
            variants={{ hover: { scale: 1.1 } }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -top-14
                       bg-black/70 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-md
                       min-w-[120px] sm:min-w-[160px] text-center"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            variants={{ hover: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ duration: 0.3 }}
          >
            Sophie Kohler
            <br /> Munich, Germany
          </motion.div>
        </motion.div>

        {/* people-02 */}
        <motion.div
          className="group absolute top-[32%] left-[62%]
                     w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] lg:w-[90px] lg:h-[90px]
                     p-[3px] sm:p-[5px] lg:p-[6px] rounded-full bg-[#5d6680] cursor-pointer"
          whileHover="hover"
        >
          <motion.img
            src="/people-02.png"
            alt="people-02"
            className="w-full h-full rounded-full object-cover"
            variants={{ hover: { scale: 1.1 } }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -top-14
                       bg-black/70 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-md
                       min-w-[120px] sm:min-w-[160px] text-center"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            variants={{ hover: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ duration: 0.3 }}
          >
            Zhao Hai Ma
            <br /> Mohe, China
          </motion.div>
        </motion.div>

        {/* people-03 */}
        <motion.div
          className="group absolute top-10 left-20
                     w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] lg:w-[90px] lg:h-[90px]
                     p-[3px] sm:p-[5px] lg:p-[6px] rounded-full bg-[#5d6680] cursor-pointer"
          whileHover="hover"
        >
          <motion.img
            src="/people-03.png"
            alt="people-03"
            className="w-full h-full rounded-full object-cover"
            variants={{ hover: { scale: 1.1 } }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -top-14
                       bg-black/70 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-md
                       min-w-[120px] sm:min-w-[160px] text-center"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            variants={{ hover: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ duration: 0.3 }}
          >
            Mark Maverick
            <br /> Colorado, USA
          </motion.div>
        </motion.div>

        {/* people-04 */}
        <motion.div
          className="hidden lg:block group absolute bottom-20 right-20
                     w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] lg:w-[90px] lg:h-[90px]
                     p-[3px] sm:p-[5px] lg:p-[6px] rounded-full bg-[#5d6680] cursor-pointer"
          whileHover="hover"
        >
          <motion.img
            src="/people-04.png"
            alt="people-04"
            className="w-full h-full rounded-full object-cover"
            variants={{ hover: { scale: 1.1 } }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -top-14
                       bg-black/70 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-md
                       min-w-[120px] sm:min-w-[160px] text-center"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            variants={{ hover: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ duration: 0.3 }}
          >
            Ava Jake
            <br /> Sydney, Australia
          </motion.div>
        </motion.div>

        {/* people-05 */}
        <motion.div
          className="hidden lg:block group absolute bottom-[20%] left-[15%]
                     w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] lg:w-[90px] lg:h-[90px]
                     p-[3px] sm:p-[5px] lg:p-[6px] rounded-full bg-[#5d6680] cursor-pointer"
          whileHover="hover"
        >
          <motion.img
            src="/people-05.png"
            alt="people-05"
            className="w-full h-full rounded-full object-cover"
            variants={{ hover: { scale: 1.1 } }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -top-14
                       bg-black/70 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-md
                       min-w-[120px] sm:min-w-[160px] text-center"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            variants={{ hover: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ duration: 0.3 }}
          >
            Xavier Smith
            <br /> Mexico, South America
          </motion.div>
        </motion.div>

        {/* people-06 */}
        <motion.div
          className="group absolute top-0 right-[22%]
                     w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] lg:w-[90px] lg:h-[90px]
                     p-[3px] sm:p-[5px] lg:p-[6px] rounded-full bg-[#5d6680] cursor-pointer"
          whileHover="hover"
        >
          <motion.img
            src="/people-06.png"
            alt="people-06"
            className="w-full h-full rounded-full object-cover"
            variants={{ hover: { scale: 1.1 } }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -top-14
                       bg-black/70 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-md
                       min-w-[120px] sm:min-w-[160px] text-center"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            variants={{ hover: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ duration: 0.3 }}
          >
            Markovsky
            <br /> Murmansk, Russia
          </motion.div>
        </motion.div>

        {/* people-07 */}
        <motion.div
          className="group absolute bottom-[28%] right-[16%]
                     w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] lg:w-[90px] lg:h-[90px]
                     p-[3px] sm:p-[5px] lg:p-[6px] rounded-full bg-[#5d6680] cursor-pointer"
          whileHover="hover"
        >
          <motion.img
            src="/people-07.png"
            alt="people-07"
            className="w-full h-full rounded-full object-cover"
            variants={{ hover: { scale: 1.1 } }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -top-14
                       bg-black/70 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-md
                       min-w-[120px] sm:min-w-[160px] text-center"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            variants={{ hover: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ duration: 0.3 }}
          >
            Kala Abimanyu
            <br /> Bekasi, Indonesia
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  </section>
);

export default World;
