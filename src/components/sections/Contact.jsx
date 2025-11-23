import { useLanguage } from '../../context/LanguageContext';

function Contact() {
  const { texts } = useLanguage();

  const email = 'saantiagodominguez93@gmail.com';
  const location = 'Las Palmas de Gran Canaria, Spain';

  return (
    <section id="contact" className="section contact">
      <h2>{texts.contact.title}</h2>
      <p>{texts.contact.description}</p>
      <div className="contact-info">
        <div>
          <strong>{texts.contact.emailLabel}:</strong>{' '}
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <div>
          <strong>{texts.contact.locationLabel}:</strong> {location}
        </div>
      </div>
    </section>
  );
}

export default Contact;
