import { motion } from "framer-motion";

import { styles } from "../styles";
import { COMPANY_NAME, HERO_SUBTITLE } from "../constants/company";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className={`relative w-full h-screen mx-auto`}>
      <div
        className={`absolute inset-0 top-[120px]  max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            {COMPANY_NAME.split(' ')[0]} <span className='text-[#915EFF]'>{COMPANY_NAME.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            {HERO_SUBTITLE}
          </p>
        </div>
      </div>

      <ComputersCanvas />

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <a 
          href='#about'
          onClick={(e) => {
            e.preventDefault();
            const element = document.getElementById('about');
            if (element) {
              const offsetTop = element.offsetTop - 100; // Учитываем высоту навбара
              window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
              });
              window.history.pushState(null, '', '#about');
            }
          }}
        >
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
