function Recommendations() {
    const pdfUrl = '/pdfs/carta-recomendacion-foton.pdf';

    return (
        <section className="section">
            <h2>Recomendaciones</h2>
            <article className="card">
                <h3>Fotón Sistemas Inteligentes, S.L.</h3>
                <p style={{ fontSize: '0.9rem' }}>
                    “Durante su periodo de prácticas, Santiago ha demostrado una excelente
                    actitud profesional y un gran potencial técnico, desarrollando flujos de
                    automatización basados en inteligencia artificial para resolver
                    problemas reales de la empresa.”
                </p>
                <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
                    <strong>Miguel Ángel Vázquez</strong>
                    <br />
                    Administrador – Fotón Sistemas Inteligentes
                </p>
                <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn secondary"
                >
                    Ver carta completa (PDF)
                </a>
            </article>
        </section>
    );
}

export default Recommendations;
