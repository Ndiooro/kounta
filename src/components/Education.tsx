import { useTranslations } from '../hooks/useTranslations';

const Education = () => {
  const t = useTranslations();

  const educationHistory = [
    {
      degree: t.education.dic.degree,
      school: t.education.dic.school,
      date: t.education.dic.date,
    },
    {
      degree: t.education.dut.degree,
      school: t.education.dut.school,
      date: t.education.dut.date,
    },
    {
      degree: t.education.bac.degree,
      school: t.education.bac.school,
      date: t.education.bac.date,
    },
  ];

  return (
    <section id="education" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {t.education.title}
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {educationHistory.map((item, index) => (
            <div key={index} className="relative group bg-gray-900/50 p-6 rounded-lg shadow-lg cursor-pointer overflow-hidden transform transition-transform duration-300 hover:scale-105">
              <h3 className="text-xl font-bold text-white">{item.degree}</h3>
              <p className="text-md text-blue-400 mt-1">{item.school}</p>
              <p className="text-sm text-gray-400 mt-2">{item.date}</p>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-purple-500 opacity-0 group-hover:opacity-100 transform scale-x-0 group-hover:scale-x-100 transition-all duration-300 origin-left shadow-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;