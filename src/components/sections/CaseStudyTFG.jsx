import { useLanguage } from '../../context/LanguageContext';

function CaseStudyTFG() {
    const { lang, texts } = useLanguage();

    const stepsEs = [
        {
            id: 1,
            title: 'Motivación y contexto político',
            description:
                'El trabajo analiza la transición del bipartidismo clásico (PSOE–PP) a un sistema multipartidista con nuevas formaciones como Podemos, Ciudadanos y Vox.',
            bullets: [
                'Impacto de la crisis de 2008 y la desconfianza en los partidos tradicionales.',
                'Necesidad de entender la geografía del voto y los bloques territoriales.',
                'Objetivo: combinar microdatos de encuestas con análisis espacial del voto.',
            ],
        },
        {
            id: 2,
            title: 'Datos: macroencuesta del CIS 2019',
            description:
                'Se utilizan los microdatos de la macroencuesta de octubre de 2019, previa a las elecciones generales.',
            bullets: [
                '17.650 encuestados; 14.653 observaciones efectivas tras filtrar no-voto, voto nulo y en blanco.',
                'Variables: recuerdo de voto, género, educación, clase social, religiosidad, percepción política y económica.',
                'Análisis finalmente a nivel provincial por falta de muestra homogénea a nivel municipal.',
            ],
        },
        {
            id: 3,
            title: 'Modelo logístico multinomial (voto oculto)',
            description:
                'Primera etapa: estimar la intención de voto “oculta” mediante un logit multinomial con cinco alternativas (PSOE, PP, Cs, UP, Vox).',
            bullets: [
                'Variable dependiente: partido al que se declara intención de votar.',
                'Regresores: recuerdo de voto, características sociodemográficas y percepciones subjetivas.',
                'Estimación por máxima verosimilitud y cálculo de efectos marginales.',
            ],
        },
        {
            id: 4,
            title: 'Reconstrucción de porcentajes provinciales de voto',
            description:
                'Con las predicciones del modelo se construyen porcentajes de voto por provincia, corrigiendo el voto oculto.',
            bullets: [
                'Cálculo de la distribución de voto por partido y provincia.',
                'Comparación con los resultados oficiales de las elecciones de noviembre de 2019.',
                'Discusión del sesgo pro-PSOE detectado en la encuesta del CIS.',
            ],
        },
        {
            id: 5,
            title: 'Matriz de pesos espaciales y Moran I global',
            description:
                'Segunda etapa: análisis espacial mediante matrices de pesos tipo “reina” y el índice de Moran global.',
            bullets: [
                'Construcción de matrices de pesos de orden 1, 2 y 3 entre provincias contiguas.',
                'Cálculo del índice de Moran I y su z-valor para cada partido.',
                'Selección del orden 1 como el más informativo en la mayoría de casos.',
            ],
        },
        {
            id: 6,
            title: 'Autocorrelación espacial local (LISA) y mapas',
            description:
                'Se aplican indicadores locales de asociación espacial para identificar clusters de voto.',
            bullets: [
                'Uso de GeoDa para estimar estadísticos locales de Moran y significación por permutaciones.',
                'Elaboración de mapas de significación y mapas de conglomerados (Alto-Alto, Bajo-Bajo, etc.).',
                'Identificación de zonas tradicionales de voto para distintos partidos.',
            ],
        },
        {
            id: 7,
            title: 'Resultados y conclusiones',
            description:
                'El trabajo demuestra que el voto en España presenta una estructura espacial clara y no aleatoria.',
            bullets: [
                'Autocorrelación espacial significativa para la mayoría de partidos.',
                'Confirmación de bloques territoriales coherentes con la historia política reciente.',
                'La geografía electoral se muestra como herramienta útil para complementar el análisis electoral clásico.',
            ],
        },
        {
            id: 8,
            title: 'Limitaciones y líneas futuras',
            description:
                'Se discuten restricciones de datos y posibles mejoras del análisis.',
            bullets: [
                'No inclusión de provincias no peninsulares en el análisis espacial.',
                'Insuficiencia de datos para un estudio robusto a nivel municipal.',
                'Extensión futura a series temporales y escenarios alternativos.',
            ],
        },
    ];

    const stepsEn = [
        {
            id: 1,
            title: 'Motivation and political context',
            description:
                'The thesis studies the shift from a traditional PSOE–PP two-party system to a fragmented party system with newcomers such as Podemos, Ciudadanos and Vox.',
            bullets: [
                'Impact of the 2008 crisis and distrust towards traditional parties.',
                'Need to understand the territorial structure of the vote.',
                'Goal: combine survey microdata with spatial analysis of electoral behaviour.',
            ],
        },
        {
            id: 2,
            title: 'Data: CIS macro-survey 2019',
            description:
                'Microdata from the October 2019 CIS macro-survey prior to the general election are used.',
            bullets: [
                '17,650 respondents; 14,653 effective observations after filtering.',
                'Variables: past vote, gender, education, social class, religiosity, political and economic perceptions.',
                'Provincial level of analysis due to sample limitations at municipal scale.',
            ],
        },
        {
            id: 3,
            title: 'Multinomial logit model (hidden vote)',
            description:
                'First stage: estimate hidden voting intentions using a multinomial logit for five parties.',
            bullets: [
                'Dependent variable: party choice among PSOE, PP, Cs, UP and Vox.',
                'Explanatory variables: past vote and individual characteristics.',
                'Maximum likelihood estimation and marginal effects.',
            ],
        },
        {
            id: 4,
            title: 'Provincial vote shares reconstruction',
            description:
                'Model predictions are used to build provincial vote shares and analyse the CIS bias.',
            bullets: [
                'Construction of provincial vote tables by party.',
                'Comparison with official 2019 election results.',
                'Discussion of the overestimation of PSOE and underestimation of Vox.',
            ],
        },
        {
            id: 5,
            title: 'Spatial weights and global Moran I',
            description:
                'Second stage: spatial dependence is assessed with queen contiguity weights and Moran’s I.',
            bullets: [
                'Queen contiguity matrices of order 1, 2 and 3.',
                'Standardised Moran’s I statistics for each party.',
                'First-order contiguity selected as the main specification.',
            ],
        },
        {
            id: 6,
            title: 'Local spatial autocorrelation (LISA) and maps',
            description:
                'Local indicators are used to identify clusters and spatial outliers.',
            bullets: [
                'Use of GeoDa to obtain local Moran statistics and significance.',
                'Significance and cluster maps (High-High, Low-Low, etc.) for each party.',
                'Detection of territorial strongholds and weak areas for each party.',
            ],
        },
        {
            id: 7,
            title: 'Findings and conclusions',
            description:
                'The thesis shows that spatial dependence is a key feature of the Spanish electoral map.',
            bullets: [
                'Significant spatial autocorrelation for most parties.',
                'Traditional strongholds consistent with political history.',
                'Geographical analysis as a useful complement to standard electoral models.',
            ],
        },
        {
            id: 8,
            title: 'Limitations and future work',
            description:
                'Data limitations and possible extensions are discussed.',
            bullets: [
                'Exclusion of non-peninsular provinces from the spatial analysis.',
                'Insufficient data for a robust municipal-level approach.',
                'Future research: time series and institutional design scenarios.',
            ],
        },
    ];

    const steps = lang === 'es' ? stepsEs : stepsEn;
    const pdfUrl = '/pdfs/tfg-analisis-espacial-voto.pdf';

    return (
        <section className="section case-study">
            <div className="case-header">
                <h2>{texts.caseStudyTFG.title}</h2>
                <p className="case-subtitle">{texts.caseStudyTFG.subtitle}</p>
                <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn secondary"
                >
                    {texts.caseStudyTFG.buttonLabel}
                </a>
            </div>

            <div className="case-steps-grid">
                {steps.map((step) => (
                    <article key={step.id} className="case-step-card">
                        <div className="case-step-number">
                            <span>{step.id}</span>
                        </div>
                        <div className="case-step-content">
                            <h3>{step.title}</h3>
                            <p className="case-step-description">{step.description}</p>
                            <ul className="case-step-list">
                                {step.bullets.map((b) => (
                                    <li key={b}>{b}</li>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default CaseStudyTFG;
