import { projects } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router-dom';

function Highlights() {
  const { texts, lang } = useLanguage();

  const labelMap = {
    tfg: texts.highlights.tfgLabel,
    'tfm-big-data': texts.highlights.tfmLabel,
    'repo-dam': texts.highlights.repoLabel,
  };

  const pageRouteMap = {
    tfg: '/case-study/tfg',
    'tfm-big-data': '/case-study/tfm',
    'repo-dam': '/dam-projects',
  };

  return (
    <section id="highlights" className="section">
      <h2>{texts.highlights.title}</h2>
      <div className="highlights-grid">
        {projects.map((project) => (
          <article key={project.id} className="card">
            <h3>
              {labelMap[project.id] ? `${labelMap[project.id]}: ` : ''}
              {lang === 'es' ? project.title : project.titleEn}
            </h3>

            <p>
              {lang === 'es'
                ? project.description
                : project.descriptionEn || project.description}
            </p>


            {project.tags && (
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {project.pdf && (
                <a
                  href={project.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="btn secondary"
                >
                  PDF
                </a>
              )}

              {pageRouteMap[project.id] && (
                <Link to={pageRouteMap[project.id]} className="btn secondary">
                  {texts.highlights.viewPage}
                </Link>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn secondary"
                >
                  GitHub
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Highlights;
