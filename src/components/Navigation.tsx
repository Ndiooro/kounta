import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useTranslations } from '../hooks/useTranslations';

interface NavigationProps {
  activeSection: string;
}

const Navigation = ({ activeSection }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage } = useAppContext();
  const t = useTranslations();

  const sections = Object.keys(t.nav).map(key => ({ id: key, label: t.nav[key as keyof typeof t.nav] }));

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-gray-800 shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <button
            onClick={() => scrollToSection('home')}
            className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"
          >
            Portfolio
          </button>

          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-8">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`relative transition-colors duration-300 ${
                    activeSection === section.id ? 'text-blue-500' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {section.label}
                  {activeSection === section.id && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></span>
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex text-sm">
                <button
                  onClick={() => setLanguage('fr')}
                  className={`px-2 py-1 rounded-l-md ${language === 'fr' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'}`}
                >
                  FR
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 rounded-r-md ${language === 'en' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'}`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 animate-fade-in">
            <div className="flex flex-col space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`block w-full text-left py-2 transition-colors duration-300 ${
                    activeSection === section.id ? 'text-blue-500' : 'text-gray-400'
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
            <div className="border-t border-gray-700 pt-4 flex justify-end items-center">
                <div className="flex text-sm">
                  <button
                    onClick={() => setLanguage('fr')}
                    className={`px-2 py-1 rounded-l-md ${language === 'fr' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'}`}
                  >
                    FR
                  </button>
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-2 py-1 rounded-r-md ${language === 'en' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'}`}
                  >
                    EN
                  </button>
                </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
