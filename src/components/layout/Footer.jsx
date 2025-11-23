import { useLanguage } from '../../context/LanguageContext';

function Footer() {
  const { texts } = useLanguage();

  return (
    <footer className="footer">
      <p>{texts.footer.text}</p>
    </footer>
  );
}

export default Footer;
