import { useLanguage } from '../../context/LanguageContext';

function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="language-switcher">
      <button
        className={lang === 'es' ? 'active' : ''}
        onClick={() => setLang('es')}
      >
        ES
      </button>
      <span>/</span>
      <button
        className={lang === 'en' ? 'active' : ''}
        onClick={() => setLang('en')}
      >
        EN
      </button>
    </div>
  );
}

export default LanguageSwitcher;
