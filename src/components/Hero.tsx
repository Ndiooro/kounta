import { useTranslations } from '../hooks/useTranslations';

const Hero = () => {
  const t = useTranslations();

  return (
    <section id="home" className="h-screen flex items-center justify-center text-center">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-4">
          <p className="text-3xl md:text-4xl text-gray-300">{t.hero.greeting}</p>
          <h1 className="text-10xl md:text-8xl font-black bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {t.hero.name}
          </h1>
        </div>
        <p className="text-xl md:text-2xl text-white mb-8">{t.hero.title}</p>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">{t.hero.description}</p>
      </div>
    </section>
  );
};

export default Hero;