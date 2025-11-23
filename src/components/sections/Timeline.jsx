import { timeline } from '../../data/timeline';
import { useLanguage } from '../../context/LanguageContext';

function Timeline() {
  const { texts } = useLanguage();

  return (
    <section id="timeline" className="section">
      <h2>{texts.timeline.title}</h2>
      <div className="timeline">
        {timeline.map((item) => (
          <article
            key={item.id}
            className={`timeline-item timeline-item-${item.type}`}
          >
            <div className="timeline-year">{item.year}</div>
            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p className="timeline-center">
                {item.center} · {item.location}
              </p>
              {item.pdf && (
                <a
                  href={item.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="timeline-link"
                >
                  Ver documento relacionado (PDF)
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Timeline;
