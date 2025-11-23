import { useLanguage } from '../../context/LanguageContext';

function DAMProjects() {
    const { lang } = useLanguage();

    const githubUrl = 'https://github.com/Santiagoooo1';

    const title =
        lang === 'es' ? 'Proyectos del ciclo DAM' : 'DAM / Software Development projects';

    const subtitle =
        lang === 'es'
            ? 'Resumen de los trabajos y proyectos desarrollados en el ciclo de Desarrollo de Aplicaciones Multiplataforma.'
            : 'Overview of the assignments and projects completed during the Multiplatform Applications Development programme.';

    const sectionsEs = [
        {
            id: 1,
            title: 'Objetivo del ciclo',
            text: [
                'El ciclo de Desarrollo de Aplicaciones Multiplataforma (DAM) me permite complementar mi perfil de datos y economía con una base sólida de programación y desarrollo de software.',
                'Durante el ciclo he trabajado con Java, bases de datos, programación orientada a objetos, desarrollo de interfaces y aplicaciones móviles, entre otros contenidos.',
            ],
        },
        {
            id: 2,
            title: 'Asignaturas y contenidos clave',
            bullets: [
                'Programación: fundamentos, POO, estructuras de datos.',
                'Bases de datos: SQL, modelado relacional y consultas complejas.',
                'Entornos de desarrollo y control de versiones (Git / GitHub).',
                'Desarrollo de interfaces y aplicaciones de escritorio.',
                'Introducción a desarrollo móvil y servicios.',
            ],
        },
        {
            id: 3,
            title: 'Tipos de proyectos incluidos en el repositorio',
            bullets: [
                'Aplicaciones en Java para gestión de información (clientes, reservas, inventarios…).',
                'Ejercicios de acceso a bases de datos (JDBC) y consultas complejas.',
                'Proyectos donde se combinan interfaces gráficas con lógica de negocio.',
                'Scripts y ejercicios adicionales en otros lenguajes: por ejemplo, Python o SQL.',
            ],
        },
        {
            id: 4,
            title: 'Qué demuestra este repositorio',
            bullets: [
                'Capacidad de escribir código limpio y organizado.',
                'Comprensión de principios básicos de diseño de software.',
                'Uso de Git y GitHub como herramientas de trabajo diarias.',
                'Integración del desarrollo de software con mi perfil analítico y de datos.',
            ],
        },
    ];

    const sectionsEn = [
        {
            id: 1,
            title: 'Programme goal',
            text: [
                'The Multiplatform Applications Development programme complements my background in Economics and Data with solid foundations in programming and software development.',
                'Throughout the course I have worked with Java, databases, object-oriented programming, UI development and mobile applications.',
            ],
        },
        {
            id: 2,
            title: 'Key subjects and contents',
            bullets: [
                'Programming: fundamentals, OOP, data structures.',
                'Databases: SQL, relational modelling and complex queries.',
                'Development environments and version control (Git / GitHub).',
                'Desktop UI and application development.',
                'Introduction to mobile development and services.',
            ],
        },
        {
            id: 3,
            title: 'Types of projects in the repository',
            bullets: [
                'Small Java applications for information management (customers, bookings, inventory…).',
                'Database access exercises (JDBC) and complex queries.',
                'Projects combining graphical interfaces with business logic.',
                'Scripts and exercises in other languages (depending on modules): e.g. Python or SQL.',
            ],
        },
        {
            id: 4,
            title: 'What this repository shows',
            bullets: [
                'Ability to write clean, organised code.',
                'Understanding of basic software design principles.',
                'Daily use of Git and GitHub.',
                'Integration of software development with my analytical/data profile.',
            ],
        },
    ];

    const sections = lang === 'es' ? sectionsEs : sectionsEn;

    const githubButtonText =
        lang === 'es' ? 'Ver repositorio en GitHub' : 'View GitHub repository';

    return (
        <section className="section case-study">
            <div className="case-header">
                <h2>{title}</h2>
                <p className="case-subtitle">{subtitle}</p>
                <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn primary"
                >
                    {githubButtonText}
                </a>
            </div>

            <div className="case-steps-grid">
                {sections.map((section) => (
                    <article key={section.id} className="case-step-card">
                        <div className="case-step-number">
                            <span>{section.id}</span>
                        </div>
                        <div className="case-step-content">
                            <h3>{section.title}</h3>

                            {section.text &&
                                section.text.map((p) => (
                                    <p key={p} className="case-step-description">
                                        {p}
                                    </p>
                                ))}

                            {section.bullets && (
                                <ul className="case-step-list">
                                    {section.bullets.map((b) => (
                                        <li key={b}>{b}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default DAMProjects;
