import { useLanguage } from '../../context/LanguageContext';

function Hero() {
  const { texts } = useLanguage();

  const cvLink = '/pdfs/cv-es.pdf'; // usa el mismo para ES/EN, o crea otro si quieres

  return (
    <section id="hero" className="section hero">
      <div className="hero-content">
        <h1>{texts.hero.title}</h1>
        <h2>{texts.hero.subtitle}</h2>
        <p>{texts.hero.description}</p>
        <div className="hero-actions">
          <a href={cvLink} target="_blank" rel="noreferrer" className="btn primary">
            {texts.hero.downloadCv}
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
