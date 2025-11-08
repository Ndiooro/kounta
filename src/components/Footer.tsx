import { useTranslations } from '../hooks/useTranslations';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const t = useTranslations();

  const quickLinks = [
    { id: 'skills', label: t.nav.skills },
    { id: 'experience', label: t.nav.experience },
    { id: 'education', label: t.nav.education },
    { id: 'projects', label: t.nav.projects },
  ];

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="text-gray-400">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 py-12 px-4 sm:px-6 lg:px-8">
        {/* Column 1: About */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white">Mouhamad Kounta</h3>
          <p className="text-sm">{t.footer.title}</p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">{t.footer.quickLinks}</h3>
          <ul className="space-y-2">
            {quickLinks.map(link => (
              <li key={link.id}>
                <button onClick={() => scrollToSection(link.id)} className="hover:text-blue-400 transition-colors">
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact & Social */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">{t.footer.contact}</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-3">
              <Mail size={16} />
              <a href="mailto:mouhamadkounta@esp.sn" className="hover:text-blue-400">mouhamadkounta@esp.sn</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} />
              <span>{t.footer.phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} />
              <span>{t.footer.address}</span>
            </li>
          </ul>
          <div className="space-y-2 pt-4">
            <h4 className="text-md font-semibold text-white">{t.footer.social}</h4>
            <div className="flex space-x-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaGithub size={20} /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaLinkedin size={20} /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaTwitter size={20} /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-900/80 py-6 text-center text-sm border-t border-gray-800">
        <p>{t.footer.copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;