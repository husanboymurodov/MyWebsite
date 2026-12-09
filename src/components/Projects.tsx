const projects = [
  {
    name: 'HujjatQidiruv',
    description: 'Semantic search web app for Uzbek PDF documents built with Django and multilingual embeddings.',
    links: [
      { url: 'https://github.com/husanboymurodov/hujjat-qidiruv', label: 'GitHub' },
      { url: 'https://hujjat-qidiruv-p24olx43ea-as.a.run.app', label: 'Live App' },
    ],
  },
  {
    name: 'AI Sales DR',
    description: 'Lead qualification web app powered by LLMs.',
    links: [
      { url: 'https://ai-sales-dr-frontend-745483922277.asia-southeast1.run.app', label: 'Live App' },
    ],
  },
  {
    name: 'OrderSmart',
    description: 'Delivery delay prediction web app.',
    links: [
      { url: 'https://huggingface.co/spaces/husanboymurodov/delivery-predictor/tree/main', label: 'Code' },
      { url: 'https://husanboymurodov-delivery-predictor.hf.space/', label: 'Live Demo' },
    ],
  },
  {
    name: 'Customer Churn Predictor',
    description: 'Churn risk classifier for imbalanced datasets.',
    links: [
      { url: 'https://huggingface.co/spaces/husanboymurodov/customer-churn-predictor/tree/main', label: 'Code' },
      { url: 'https://husanboymurodov-customer-churn-predictor.hf.space/', label: 'Live Demo' },
    ],
  },
  {
    name: 'Instagram Viewer & Blocker',
    description: 'Privacy-focused Chrome and Firefox extension.',
    links: [
      { url: 'https://github.com/husanboymurodov/instagram-viewer-blocker', label: 'GitHub' },
      { url: 'https://addons.mozilla.org/addon/instagram-viewer-blocker/', label: 'Firefox' },
    ],
  },
  {
    name: 'FitHub',
    description: 'Health tracking web app with analytics.',
    links: [
      { url: 'https://github.com/husanboymurodov/FitHub', label: 'GitHub' },
      { url: 'https://fithub-app-745483922277.asia-southeast1.run.app/', label: 'Live App' },
    ],
  },
]

const Projects = () => {
  return (
    <div className="projects-grid">
      {projects.map((project) => {
        const projectSlug = project.name.split(' ')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
        return (
          <article key={project.name} id={projectSlug} className="project-card">
            <h3 className="project-title">{project.name}</h3>
            <p className="project-desc">{project.description}</p>

            {project.links && project.links.length > 0 && (
              <div className="project-links">
                {project.links.map(link => (
                  <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="project-link">
                    {link.label === 'GitHub' ? (
                      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    )}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

export default Projects
