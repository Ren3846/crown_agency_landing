import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { COMPANY_NAME, TELEGRAM_CONTACT, TELEGRAM_LINK } from "../constants/company";
import { fadeIn } from "../utils/motion";

const Footer = () => {
  return (
    <footer className='relative z-0 bg-primary border-t border-tertiary'>
      <div className={`${styles.paddingX} ${styles.paddingY} max-w-7xl mx-auto`}>
        <motion.div
          variants={fadeIn("up", "spring", 0.2, 1)}
          className='flex flex-col sm:flex-row justify-between items-center gap-4'
        >
          <div className='flex flex-col items-center sm:items-start'>
            <h3 className='text-white text-[20px] font-bold'>{COMPANY_NAME}</h3>
            <p className='text-secondary text-[14px] mt-1'>
              © {new Date().getFullYear()} {COMPANY_NAME}. Всі права захищені.
            </p>
          </div>

          <a
            href={TELEGRAM_LINK}
            target='_blank'
            rel='noopener noreferrer'
            className='px-6 py-3 bg-tertiary rounded-xl text-white font-semibold hover:bg-[#915EFF] transition-colors duration-300 flex items-center gap-2'
          >
            <svg
              className='w-5 h-5'
              fill='currentColor'
              viewBox='0 0 24 24'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path d='M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.174 1.858-.924 6.664-1.305 8.844-.164.93-.488 1.24-.802 1.27-.68.062-1.197-.45-1.857-.881-1.03-.69-1.612-1.12-2.612-1.794-1.158-.78-.408-1.21.253-1.91.174-.184 3.15-2.9 3.21-3.147.008-.031.015-.147-.057-.208-.072-.062-.178-.041-.255-.024-.109.023-1.84 1.17-5.195 3.438-.492.343-.938.51-1.338.502-.44-.009-1.287-.249-1.916-.455-.773-.254-1.386-.388-1.332-.82.027-.216.4-.437 1.102-.663 4.24-1.85 7.06-3.07 8.475-3.66 4.08-1.72 4.93-2.02 5.49-2.04.118-.004.384.028.556.164.14.11.179.258.197.361.018.103.04.34.022.525z'/>
            </svg>
            Напишіть нам
          </a>
        </motion.div>

        <motion.div
          variants={fadeIn("up", "spring", 0.3, 1)}
          className='mt-6 pt-6 border-t border-tertiary flex flex-col sm:flex-row justify-between items-center gap-4'
        >
          <div className='flex flex-wrap gap-4 justify-center sm:justify-start'>
            <Link to='/' className='text-secondary hover:text-white text-[14px] transition-colors'>
              Головна
            </Link>
            <a 
              href='#about' 
              className='text-secondary hover:text-white text-[14px] transition-colors'
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById('about');
                if (element) {
                  const offsetTop = element.offsetTop - 100;
                  window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                  });
                  window.history.pushState(null, '', '#about');
                }
              }}
            >
              Про нас
            </a>
            <a 
              href='#work' 
              className='text-secondary hover:text-white text-[14px] transition-colors'
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById('work');
                if (element) {
                  const offsetTop = element.offsetTop - 100;
                  window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                  });
                  window.history.pushState(null, '', '#work');
                }
              }}
            >
              Роботи
            </a>
            <Link to='/portfolio' className='text-secondary hover:text-white text-[14px] transition-colors'>
              Портфоліо
            </Link>
            <a 
              href='#contact' 
              className='text-secondary hover:text-white text-[14px] transition-colors'
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById('contact');
                if (element) {
                  const offsetTop = element.offsetTop - 100;
                  window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                  });
                  window.history.pushState(null, '', '#contact');
                }
              }}
            >
              Контакти
            </a>
          </div>

          <div className='text-secondary text-[14px]'>
            Telegram: <a href={TELEGRAM_LINK} target='_blank' rel='noopener noreferrer' className='text-[#915EFF] hover:text-white transition-colors'>{TELEGRAM_CONTACT}</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
