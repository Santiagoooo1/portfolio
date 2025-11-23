import { useLanguage } from '../../context/LanguageContext';

function CoverLetter() {
    const { lang } = useLanguage();

    const letterEs = [
        'Soy un profesional con formación en Economía, Big Data, Business Analytics y Desarrollo de Aplicaciones Multiplataforma. A lo largo de mi recorrido académico y profesional he tenido la oportunidad de trabajar en proyectos que combinan análisis de datos, modelización estadística y desarrollo tecnológico, lo que me ha permitido construir un perfil versátil y orientado a la resolución de problemas complejos.',
        'Mi base analítica se consolidó durante mis estudios en Economía, especialmente en mi Trabajo Fin de Grado, centrado en el análisis espacial del voto en España mediante modelos econométricos y técnicas de geografía electoral. Posteriormente, a través del Máster en Big Data y Data Science, profundicé en el uso de machine learning, el procesamiento de grandes volúmenes de datos y la arquitectura cloud. En este contexto desarrollé mi Trabajo Fin de Máster, un proyecto aplicado sobre la detección de anomalías en plantas solares fotovoltaicas utilizando modelos predictivos y pipelines de datos en la nube.',
        'Actualmente complemento esta formación con el ciclo de Desarrollo de Aplicaciones Multiplataforma, donde he adquirido competencias en programación orientada a objetos, bases de datos, diseño de interfaces, control de versiones y desarrollo de software. Esto me ha permitido avanzar hacia un perfil más completo, capaz de diseñar soluciones tecnológicas de principio a fin e integrar modelos analíticos en aplicaciones reales.',
        'Me considero una persona responsable, curiosa y orientada al aprendizaje continuo. Me motiva trabajar en entornos donde pueda aplicar tanto mis capacidades técnicas como mi visión analítica, y donde sea posible aportar valor a través de soluciones bien diseñadas, eficientes y basadas en datos. Mi trayectoria multidisciplinar refleja una voluntad constante de mejorar, aprender y adaptarme a distintos retos y contextos.',
        'Mi objetivo es seguir creciendo en proyectos que combinen tecnología, datos y toma de decisiones, y continuar desarrollando un perfil profesional sólido, riguroso y orientado al impacto.',
    ];

    const letterEn = [
        'I am a professional with training in Economics, Big Data, Business Analytics and Software Development. Throughout my academic and professional journey, I have worked on projects that combine data analysis, statistical modelling and technological development, which has allowed me to build a versatile profile oriented toward solving complex problems.',
        'My analytical foundation was strengthened during my Economics degree, particularly through my Bachelor Thesis, focused on spatial analysis of voting behaviour in Spain using econometric models and electoral geography techniques. Later, through the Master’s in Big Data and Data Science, I deepened my knowledge of machine learning, large-scale data processing and cloud architecture. In this context, I developed my Master Thesis, an applied project on detecting anomalies in photovoltaic plants using predictive models and cloud data pipelines.',
        'I am currently complementing this background with the Multiplatform Applications Development programme, where I have gained skills in object-oriented programming, databases, UI development, version control and software engineering. This has enabled me to evolve into a more complete profile, capable of designing end-to-end technological solutions and integrating analytical models into real applications.',
        'I consider myself a responsible, curious and continuously learning-oriented person. I am motivated by environments where I can apply both my technical capabilities and analytical perspective, contributing through well-designed, efficient and data-driven solutions. My multidisciplinary path reflects a constant willingness to improve, learn and adapt to new challenges.',
        'My goal is to continue growing in projects that combine technology, data and decision-making, strengthening a professional profile that is solid, rigorous and impact-oriented.',
    ];

    const letter = lang === 'es' ? letterEs : letterEn;
    const title = lang === 'es' ? 'Carta de presentación' : 'Cover letter';
    const pdfUrl = '/pdfs/carta-presentacion.pdf';
    const buttonText =
        lang === 'es' ? 'Ver carta completa (PDF)' : 'View full letter (PDF)';

    return (
        <section className="section">
            <h2>{title}</h2>
            <article className="card">
                {letter.map((paragraph) => (
                    <p key={paragraph} style={{ fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                        {paragraph}
                    </p>
                ))}

                <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn secondary"
                >
                    {buttonText}
                </a>
            </article>
        </section>
    );
}

export default CoverLetter;
