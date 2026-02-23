import React, { useEffect, useState, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { COMPANY_NAME, COMPANY_TAGLINE } from "../constants/company";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const location = useLocation();
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Функция для прокрутки к элементу с повторными попытками
  const scrollToElement = useCallback((id, attempts = 0) => {
    const element = document.getElementById(id);
    if (element) {
      // Используем scrollIntoView для более надежной прокрутки
      const yOffset = -100; // Учитываем высоту навбара
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      
      window.scrollTo({
        top: y,
        behavior: 'smooth'
      });
      
      // Обновляем URL без перезагрузки страницы
      window.history.pushState(null, '', `#${id}`);
      return true;
    } else if (attempts < 10) {
      // Повторяем попытку до 10 раз с задержкой
      setTimeout(() => scrollToElement(id, attempts + 1), 50);
      return false;
    }
    return false;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Определяем активный пункт меню на основе текущего пути
  useEffect(() => {
    if (location.pathname === "/portfolio") {
      setActive("Портфоліо");
    } else {
      // Для якорных ссылок определяем активный пункт при скролле
      const handleHashChange = () => {
        const hash = window.location.hash;
        if (hash) {
          const navItem = navLinks.find(nav => `#${nav.id}` === hash);
          if (navItem) {
            setActive(navItem.title);
          }
        } else {
          setActive("");
        }
      };
      
      handleHashChange();
      window.addEventListener("hashchange", handleHashChange);
      return () => window.removeEventListener("hashchange", handleHashChange);
    }
  }, [location]);

  return (
    <nav
      className={`${
        styles.paddingX
      } w-full flex items-center py-5 fixed top-0 z-20 ${
        scrolled ? "bg-primary" : "bg-transparent"
      }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          {/* <img src={logo} alt='logo' className='w-9 h-9 object-contain' /> */}
          <p className='text-white text-[18px] font-bold cursor-pointer flex '>
            {COMPANY_NAME} &nbsp;
            <span className='sm:block hidden'> | {COMPANY_TAGLINE}</span>
          </p>
        </Link>

        <ul className='list-none hidden sm:flex flex-row gap-10 items-center'>
          {navLinks.map((nav) => {
            const isActive = active === nav.title || (location.pathname === "/portfolio" && nav.title === "Портфоліо");
            const isHighlighted = nav.isHighlighted;
            return (
              <li
                key={nav.id}
                className={`${
                  isActive ? "text-white font-semibold" : "text-secondary"
                } hover:text-white text-[18px] font-medium cursor-pointer transition-colors`}
              >
                {nav.isRoute ? (
                  <Link 
                    to={nav.id} 
                    className={`${
                      isActive ? "text-white" : ""
                    } ${
                      isHighlighted 
                        ? "px-4 py-2 bg-[#915EFF] rounded-lg hover:bg-[#7c4dd1] transition-colors font-semibold" 
                        : ""
                    }`}
                  >
                    {nav.title}
                  </Link>
                ) : (
                  <a 
                    href={location.pathname === "/" ? `#${nav.id}` : `/#${nav.id}`}
                    className={isActive ? "text-white" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setActive(nav.title);
                      if (location.pathname !== "/") {
                        window.location.href = `/#${nav.id}`;
                        return;
                      }
                      
                      // Прокрутка с повторными попытками
                      scrollToElement(nav.id);
                    }}
                  >
                    {nav.title}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className='sm:hidden flex flex-1 justify-end items-center'>
          {/* <img
            src={toggle ? close : menu}
            alt='menu'
            className='w-[28px] h-[28px] object-contain'
            onClick={() => setToggle(!toggle)}
          /> */}

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className='list-none flex justify-end items-start flex-1 flex-col gap-4'>
              {navLinks.map((nav) => {
                const isActive = active === nav.title || (location.pathname === "/portfolio" && nav.title === "Портфоліо");
                const isHighlighted = nav.isHighlighted;
                return (
                  <li
                    key={nav.id}
                    className={`font-poppins font-medium cursor-pointer text-[16px] ${
                      isActive ? "text-white font-semibold" : "text-secondary"
                    }`}
                    onClick={() => {
                      setToggle(!toggle);
                      setActive(nav.title);
                    }}
                  >
                    {nav.isRoute ? (
                      <Link 
                        to={nav.id}
                        className={`${
                          isHighlighted 
                            ? "px-4 py-2 bg-[#915EFF] rounded-lg hover:bg-[#7c4dd1] transition-colors font-semibold inline-block" 
                            : ""
                        }`}
                      >
                        {nav.title}
                      </Link>
                    ) : (
                      <a 
                        href={location.pathname === "/" ? `#${nav.id}` : `/#${nav.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setToggle(false);
                          setActive(nav.title);
                          if (location.pathname !== "/") {
                            window.location.href = `/#${nav.id}`;
                            return;
                          }
                          
                          // Прокрутка с повторными попытками
                          scrollToElement(nav.id);
                        }}
                      >
                        {nav.title}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
