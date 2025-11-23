import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

function Navbar() {
  const { texts } = useLanguage();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <a href="/" className="navbar-logo">
          SD
        </a>
      </div>

      <nav className="navbar-center">
        <a href="/#hero">{texts.navbar.about}</a>
        <a href="/#timeline">{texts.navbar.timeline}</a>
        <a href="/#highlights">{texts.navbar.highlights}</a>
        <a href="/case-study/tfm">{texts.navbar.caseStudyTFM}</a>
        <a href="/case-study/tfg">{texts.navbar.caseStudyTFG}</a>
        <a href="/dam-projects">{texts.navbar.damProjects}</a>
        <a href="/#contact">{texts.navbar.contact}</a>
      </nav>

      <div className="navbar-right">
        <LanguageSwitcher />
      </div>
    </header>
  );
}

export default Navbar;

