import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { PORTFOLIO_TITLE, PORTFOLIO_SUBTITLE } from "../constants/company";
import { fadeIn, textVariant } from "../utils/motion";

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

const Works = () => {
  // Показываем только первые 3 проекта на главной странице
  const displayedProjects = projects.slice(0, 3);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>{PORTFOLIO_TITLE}</p>
        <h2 className={`${styles.sectionHeadText}`}>{PORTFOLIO_SUBTITLE}</h2>
      </motion.div>

      <div className='mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7'>
        {displayedProjects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>

      <motion.div
        variants={fadeIn("up", "spring", 0.4, 1)}
        className='mt-12 flex justify-center'
      >
        <Link
          to='/portfolio'
          className='px-8 py-4 bg-tertiary rounded-xl text-white font-semibold hover:bg-[#915EFF] transition-colors duration-300'
        >
          Переглянути всі проєкти
        </Link>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Works, "work");
