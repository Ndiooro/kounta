import profileImage from '../assets/profile.jpg';
import { useTranslations } from '../hooks/useTranslations';

const About = () => {
  const t = useTranslations();

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text on the left */}
          <div className="md:w-2/3 text-lg text-gray-300 space-y-4">
                <h2 className="text-4xl font-bold text-left mb-12">
                    <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                        {t.about.title}
                    </span>
                </h2>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
          {/* Image on the right */}
          <div className="md:w-1/3 flex justify-center">
            <img src={profileImage} alt="Mouhamad Kounta" className="w-74 h-74 rounded-full object-cover shadow-lg shadow-purple-500/30" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;