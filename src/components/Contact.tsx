import { useTranslations } from '../hooks/useTranslations';

const Contact = () => {
  const t = useTranslations();

  return (
    <section id="contact" className="relative bg-black py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {t.contact.title}
          </span>
        </h2>
        <p className="text-gray-300 mb-8">{t.contact.description}</p>
        
        <form className="space-y-6 text-left">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-white">{t.contact.name}</label>
            <input type="text" id="name" className="mt-1 block w-full px-3 py-2 bg-gray-800 text-white border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white">{t.contact.email}</label>
            <input type="email" id="email" className="mt-1 block w-full px-3 py-2 bg-gray-800 text-white border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-white">{t.contact.message}</label>
            <textarea id="message" rows={4} className="mt-1 block w-full px-3 py-2 bg-gray-800 text-white border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
          </div>
          <div>
            <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              {t.contact.button}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;