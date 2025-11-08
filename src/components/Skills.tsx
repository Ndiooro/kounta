import { useEffect, useRef } from 'react';
import { FaPython, FaReact, FaNodeJs, FaDocker, FaAws, FaJava, FaPhp, FaAngular, FaBrain, FaGithub, FaHtml5, FaCss3Alt } from 'react-icons/fa';import { SiTypescript, SiTailwindcss, SiPostgresql, SiScikitlearn, SiN8N, SiExpress, SiSpringboot, SiOdoo, SiNestjs, SiJavascript, SiMysql, SiMongodb, SiJquery } from 'react-icons/si';
import { useTranslations } from '../hooks/useTranslations';

const skills = {
  languages: [
    { name: 'Python', icon: <FaPython size={40} /> },
    { name: 'Java', icon: <FaJava size={40} /> },
    { name: 'PHP', icon: <FaPhp size={40} /> },
    { name: 'TypeScript', icon: <SiTypescript size={40} /> },
  ],
  frameworks: [
    { name: 'React', icon: <FaReact size={40} /> },
    { name: 'Angular', icon: <FaAngular size={40} /> },
    { name: 'Node.js', icon: <FaNodeJs size={40} /> },
    { name: 'ExpressJS', icon: <SiExpress size={40} /> },
    { name: 'NestJS', icon: <SiNestjs size={40} /> },
    { name: 'Spring Boot', icon: <SiSpringboot size={40} /> },    
    { name: 'Deep Learning', icon: <FaBrain size={40} /> },
  ],
  tools: [
    { name: 'Docker', icon: <FaDocker size={40} /> },
    { name: 'AWS', icon: <FaAws size={40} /> },
    { name: 'N8n', icon: <SiN8N size={40} /> },
    { name: 'Odoo', icon: <SiOdoo size={40} /> },
    { name: 'PostgreSQL', icon: <SiPostgresql size={40} /> },
    { name: 'Scikit-learn', icon: <SiScikitlearn size={40} /> },
  ],
  other: [
    { name: 'JavaScript', icon: <SiJavascript size={40} /> },
    { name: 'HTML/CSS', icon: <div className="flex gap-2">{<FaHtml5 size={40} />} {<FaCss3Alt size={40} />}</div> },
    { name: 'MySQL', icon: <SiMysql size={40} /> },
    { name: 'MongoDB', icon: <SiMongodb size={40} /> },
    { name: 'jQuery', icon: <SiJquery size={40} /> },
    { name: 'GitHub', icon: <FaGithub size={40} /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss size={40} /> },
  ],
};

const Skills = () => {
  const t = useTranslations();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('skills-row-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const skillRows = sectionRef.current?.querySelectorAll('.skills-row');
    skillRows.forEach(row => observer.observe(row));

    return () => skillRows.forEach(row => observer.unobserve(row));
  }, []);

  return (
    <section id="skills" className="relative bg-black py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {t.skills.title}
          </span>
        </h2>
        <p className="text-center text-gray-300 mb-12">{t.skills.description}</p>
        
        <div ref={sectionRef} className="space-y-12">
          <div className="skills-row skills-row-left">
            <h3 className="text-2xl font-bold text-center mb-6 text-white">Langages</h3>
            <div className="flex flex-wrap justify-center gap-8">
              {skills.languages.map(skill => <div key={skill.name} className="flex flex-col items-center gap-2 text-gray-200 transition-transform duration-300 skill-icon"> {skill.icon} <span>{skill.name}</span> </div>)}
            </div>
          </div>
          <div className="skills-row skills-row-right">
            <h3 className="text-2xl font-bold text-center mb-6 text-white">{t.skills.frameworks}</h3>
            <div className="flex flex-wrap justify-center gap-8">
              {skills.frameworks.map(skill => <div key={skill.name} className="flex flex-col items-center gap-2 text-gray-200 transition-transform duration-300 skill-icon"> {skill.icon} <span>{skill.name}</span> </div>)}
            </div>
          </div>
          <div className="skills-row skills-row-left">
            <h3 className="text-2xl font-bold text-center mb-6 text-white">{t.skills.tools}</h3>
            <div className="flex flex-wrap justify-center gap-8">
              {skills.tools.map(skill => <div key={skill.name} className="flex flex-col items-center gap-2 text-gray-200 transition-transform duration-300 skill-icon"> {skill.icon} <span>{skill.name}</span> </div>)}
            </div>
          </div>
          <div className="skills-row skills-row-right">
            <h3 className="text-2xl font-bold text-center mb-6 text-white">{t.skills.other}</h3>
            <div className="flex flex-wrap justify-center gap-8">
              {skills.other.map(skill => <div key={skill.name} className="flex flex-col items-center gap-2 text-gray-200 transition-transform duration-300 skill-icon"> {skill.icon} <span>{skill.name}</span> </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;