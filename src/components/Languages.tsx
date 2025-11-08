import { useTranslations } from '../hooks/useTranslations';

const LanguageBar = ({ language, percentage }: { language: string; percentage: number }) => (
  <div>
    <div className="flex justify-between mb-1">
      <span className="text-base font-medium text-white">{language}</span>
      <span className="text-sm font-medium text-white">{percentage}%</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
      <div
        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2.5 rounded-full"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  </div>
);

const Languages = () => {
  const t = useTranslations();

  return (
    <section id="languages" className="relative bg-black py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {t.languages.title}
          </span>
        </h2>
        <div className="max-w-2xl mx-auto space-y-6">
          <LanguageBar language={t.languages.french} percentage={85} />
          <LanguageBar language={t.languages.english} percentage={55} />
        </div>
      </div>
    </section>
  );
};

export default Languages;