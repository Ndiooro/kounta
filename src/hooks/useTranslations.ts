import { useAppContext } from '../context/AppContext';
import { translations } from '../translations';

export const useTranslations = () => {
  const { language } = useAppContext();
  return translations[language];
};