import { useEffect } from 'react';
import { useTranslations } from '../hooks/useTranslations';

const ExperienceItem = ({ experience, side }: { experience: any; side: 'left' | 'right' }) => {
  return (
    <div className={`timeline-item ${side}`}>
      <div className="timeline-dot"></div>
      <div className="timeline-content">
        <h3 className="text-xl font-bold text-blue-400">{experience.title}</h3>
        <p className="text-lg font-semibold mb-2 text-white">{experience.company}</p>
        <ul className="list-disc list-inside space-y-1 text-gray-300">
          {experience.tasks.map((task: string, i: number) => (
            <li key={i}>{task}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Experience = () => {
  const t = useTranslations();
  const experiences = [
    t.experience.dataScientist,
    t.experience.fullstack,
    t.experience.backend,
    t.experience.dataEngineer,
    t.experience.toftalData,
    t.experience.haske,
    t.experience.competence221,
    t.experience.yaakomom,
    t.experience.studyProject,
    t.experience.cee,
    t.experience.tolbi,
  ];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('timeline-item-visible');
        }
      });
    }, { threshold: 0.1 });

    const items = document.querySelectorAll('.timeline-item');
    items.forEach(item => observer.observe(item));

    return () => items.forEach(item => observer.unobserve(item));
  }, [experiences]);

  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {t.experience.title}
          </span>
        </h2>
        <div className="timeline-container">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} experience={exp} side={index % 2 === 0 ? 'left' : 'right'} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;