import { useState } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { X } from 'lucide-react';

type Certification = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  type: string;
};

const Certifications = () => {
  const t = useTranslations();
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const certifications: Certification[] = Object.values(t.certifications).filter(
    (c): c is Certification => typeof c === 'object'
  );

  return (
    <section id="certifications" className="relative bg-black py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {t.certifications.title}
          </span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              onClick={() => setSelectedCert(cert)}
              className="relative group bg-gray-900/50 p-6 rounded-lg shadow-lg cursor-pointer overflow-hidden transform transition-transform duration-300 hover:scale-105"
            >
              <h3 className="text-xl font-bold mb-2 text-white">{cert.title}</h3>
              <p className="text-blue-500 dark:text-blue-400">{cert.issuer}</p>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-purple-500 opacity-0 group-hover:opacity-100 transform scale-x-0 group-hover:scale-x-100 transition-all duration-300 origin-left shadow-glow"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 animate-fade-in"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-gray-900 p-8 rounded-lg shadow-2xl max-w-lg w-full mx-4 relative animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-white"
            >
              <X size={24} />
            </button>
            <h3 className="text-2xl font-bold mb-2 text-white">{selectedCert.title}</h3>
            <p className="text-lg text-blue-500 dark:text-blue-400 mb-1">{selectedCert.issuer}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Obtenu en {selectedCert.date}
            </p>
            <p className="text-gray-300 mb-4">{selectedCert.description}</p>
            <span className="inline-block bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {selectedCert.type}
            </span>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;