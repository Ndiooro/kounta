import { useTranslations } from '../hooks/useTranslations';

const ProjectCard = ({ title, description }: { title: string; description: string }) => (
  <div className="bg-white dark:bg-gray-800/50 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
    <h3 className="text-2xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600 dark:text-gray-400">{description}</p>
  </div>
);

const Projects = () => {
  const t = useTranslations();

  const projects = [
    {
      title: t.projects.kountacv.title,
      description: t.projects.kountacv.description,
    },
    {
      title: t.projects.netflix.title,
      description: t.projects.netflix.description,
    },
    {
      title: t.projects.wildlife.title,
      description: t.projects.wildlife.description,
    },
  ];

  return (
    <section id="projects" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {t.projects.title}
          </span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(p => <ProjectCard key={p.title} title={p.title} description={p.description} />)}
        </div>
      </div>
    </section>
  );
};

export default Projects;