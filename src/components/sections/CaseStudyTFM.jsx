import { useLanguage } from '../../context/LanguageContext';

function CaseStudyTFM() {
    const { lang, texts } = useLanguage();

    const stepsEs = [
        {
            id: 1,
            title: 'Planteamiento del problema y objetivos',
            description:
                'El proyecto surge de la necesidad de detectar ineficiencias y anomalías en plantas solares fotovoltaicas para reducir pérdidas de energía y mejorar el mantenimiento.',
            bullets: [
                'Contexto de crecimiento de las energías renovables.',
                'Importancia de monitorizar miles de strings e inversores de forma automática.',
                'Objetivo: construir una solución de analítica y machine learning aplicable a planta real.',
            ],
        },
        {
            id: 2,
            title: 'Recopilación y preparación de los datos',
            description:
                'Se construye un pipeline de datos desde los sistemas de monitorización de la planta hasta un dataset limpio para modelización.',
            bullets: [
                'Datos históricos de producción de strings e inversores y datos meteorológicos asociados.',
                'Procesos ETL en Python (limpieza, imputación de nulos, agregaciones temporales).',
                'Construcción de variables explicativas: irradiancia, temperatura de módulo, hora del día, etc.',
            ],
        },
        {
            id: 3,
            title: 'Análisis exploratorio y definición de reglas',
            description:
                'Antes de modelizar, se estudian patrones de producción y se definen umbrales iniciales de comportamiento anómalo.',
            bullets: [
                'Estudio de curvas de potencia frente a irradiancia y temperatura.',
                'Identificación de strings con patrones claramente degradados.',
                'Definición de primeras reglas heurísticas para validar los modelos.',
            ],
        },
        {
            id: 4,
            title: 'Modelos de predicción y detección de anomalías',
            description:
                'Se entrenan distintos modelos supervisados para estimar la potencia esperada y detectar desviaciones significativas.',
            bullets: [
                'Comparación de varios algoritmos: regresión lineal, Random Forest, XGBoost y redes neuronales.',
                'Uso de métricas como R² y MAE para evaluar rendimiento.',
                'Selección de modelos finales en función de precisión y capacidad de generalización.',
            ],
        },
        {
            id: 5,
            title: 'Arquitectura cloud y automatización',
            description:
                'Diseño de una arquitectura en la nube para procesar los datos en continuo y aplicar los modelos entrenados.',
            bullets: [
                'Ingesta periódica de datos desde la API de monitorización.',
                'Uso de servicios serverless y almacenamiento escalable.',
                'Pipeline automatizado desde la obtención de datos hasta la generación de indicadores de anomalía.',
            ],
        },
        {
            id: 6,
            title: 'Visualización, alertas y resultados',
            description:
                'Los resultados del modelo se integran en dashboards y sistemas de alertas para el equipo de operación y mantenimiento.',
            bullets: [
                'Creación de paneles con KPIs de producción, anomalías y evolución temporal.',
                'Definición de reglas de alarma basadas en umbrales de error y número de strings afectados.',
                'Conclusión: mejora en la detección temprana de fallos y propuesta de solución escalable a otras plantas.',
            ],
        },
    ];

    const stepsEn = [
        {
            id: 1,
            title: 'Problem statement and goals',
            description:
                'The project addresses the need to detect inefficiencies and anomalies in PV plants to reduce energy losses and improve maintenance.',
            bullets: [
                'Context of increasing renewable energy penetration.',
                'Need to monitor thousands of strings and inverters automatically.',
                'Goal: build a data and ML solution deployable in a real plant.',
            ],
        },
        {
            id: 2,
            title: 'Data collection and preparation',
            description:
                'A full data pipeline is built from plant monitoring systems to a clean modelling dataset.',
            bullets: [
                'Historical string/inverter production data together with weather data.',
                'ETL processes in Python (cleaning, missing values, temporal aggregations).',
                'Feature engineering: irradiance, module temperature, hour of day, etc.',
            ],
        },
        {
            id: 3,
            title: 'Exploratory analysis and rule definition',
            description:
                'Before modelling, production patterns are analysed and initial anomaly rules are defined.',
            bullets: [
                'Power versus irradiance and temperature curves.',
                'Identification of clearly degraded strings.',
                'Heuristic rules used to validate the ML models.',
            ],
        },
        {
            id: 4,
            title: 'Prediction and anomaly detection models',
            description:
                'Several supervised models are trained to estimate expected power and flag significant deviations.',
            bullets: [
                'Model comparison: linear regression, Random Forest, XGBoost, neural networks.',
                'Evaluation using R², MAE and other relevant metrics.',
                'Final model selection based on accuracy and robustness.',
            ],
        },
        {
            id: 5,
            title: 'Cloud architecture and automation',
            description:
                'Cloud-based architecture to process continuous data streams and apply the trained models.',
            bullets: [
                'Periodic ingestion from the monitoring API.',
                'Use of serverless services and scalable storage.',
                'End-to-end pipeline from raw data to anomaly indicators.',
            ],
        },
        {
            id: 6,
            title: 'Visualisation, alerts and outcomes',
            description:
                'Model outputs are integrated into dashboards and alert systems for O&M teams.',
            bullets: [
                'Dashboards with production KPIs and anomaly evolution.',
                'Alert rules based on error thresholds and affected strings.',
                'Conclusion: earlier fault detection and scalable solution design.',
            ],
        },
    ];

    const steps = lang === 'es' ? stepsEs : stepsEn;
    const pdfUrl = '/pdfs/tfm-big-data.pdf';

    return (
        <section className="section case-study">
            <div className="case-header">
                <h2>{texts.caseStudyTFM.title}</h2>
                <p className="case-subtitle">{texts.caseStudyTFM.subtitle}</p>
                <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn secondary"
                >
                    {texts.caseStudyTFM.buttonLabel}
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

export default CaseStudyTFM;
