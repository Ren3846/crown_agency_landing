import React, { useState, useMemo } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { projects } from "../constants";
import { PORTFOLIO_TITLE, PORTFOLIO_SUBTITLE } from "../constants/company";
import { fadeIn, textVariant, staggerContainer } from "../utils/motion";
import { Navbar, Footer } from "../components";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => {
  return (
    <motion.div 
      variants={fadeIn("up", "spring", index * 0.5, 0.75)} 
      className='h-full flex'
    >
      <Tilt
        tiltMaxAngleX={45}
        tiltMaxAngleY={45}
        scale={1}
        transitionSpeed={450}
        className='bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full flex flex-col'
        style={{ height: '100%' }}
      >
        <div className='relative w-full h-[230px] flex-shrink-0'>
          <img
            src={image}
            alt='project_image'
            className='w-full h-full object-cover rounded-2xl'
          />

          <div className='absolute inset-0 flex justify-end m-3 card-img_hover'>
            <div
              onClick={() => window.open(source_code_link, "_blank")}
              className='black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer'
            >
              <span className='text-white text-xl'>↗</span>
            </div>
          </div>
        </div>

        <div className='mt-5 flex-grow flex flex-col min-h-0'>
          <h3 className='text-white font-bold text-[24px] flex-shrink-0'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px] flex-grow overflow-hidden'>{description}</p>
        </div>

        <div className='mt-4 flex flex-wrap gap-2 flex-shrink-0'>
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("Всі");

  // Получаем все уникальные теги из проектов с использованием useMemo
  const allTags = useMemo(() => {
    const tagsSet = new Set(["Всі"]);
    projects.forEach((project) => {
      project.tags.forEach((tag) => {
        tagsSet.add(tag.name);
      });
    });
    return Array.from(tagsSet);
  }, []);

  // Фильтруем проекты по выбранному тегу с использованием useMemo
  const filteredProjects = useMemo(() => {
    if (activeFilter === "Всі") {
      return projects;
    }
    return projects.filter((project) =>
      project.tags.some((tag) => tag.name === activeFilter)
    );
  }, [activeFilter]);

  return (
    <div className='relative z-0 bg-primary'>
      <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
        <Navbar />
      </div>
      
      <motion.section
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.25 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <motion.div variants={textVariant()}>
          <p className={`${styles.sectionSubText} `}>{PORTFOLIO_TITLE}</p>
          <h2 className={`${styles.sectionHeadText}`}>{PORTFOLIO_SUBTITLE}</h2>
        </motion.div>

        <div className='mt-4 mb-4 flex gap-3 flex-wrap items-center'>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setActiveFilter(tag);
              }}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-300 ${
                activeFilter === tag
                  ? "bg-white text-black border-white"
                  : "text-white border-white hover:bg-white hover:text-black"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <motion.div
          variants={fadeIn("", "", 0.1, 1)}
          className='mb-10'
        >
          <p className='text-secondary text-[14px]'>
            Знайдено проєктів: <span className='text-white font-semibold'>{filteredProjects.length}</span>
          </p>
        </motion.div>

        {filteredProjects.length === 0 ? (
          <motion.div
            variants={fadeIn("up", "spring", 0.2, 1)}
            className='mt-20 text-center'
          >
            <p className='text-secondary text-[18px]'>Проєкти з таким тегом не знайдено</p>
          </motion.div>
        ) : (
          <motion.div
            key={activeFilter}
            variants={staggerContainer()}
            initial='hidden'
            animate='show'
            className='mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7'
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={`project-${project.name}-${index}`} index={index} {...project} />
            ))}
          </motion.div>
        )}
      </motion.section>
      
      <Footer />
    </div>
  );
};

export default Portfolio;
