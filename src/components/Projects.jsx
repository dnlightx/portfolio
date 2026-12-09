import workshopPreview from '../assets/workshop-landing.webp';
import workshopPreviewSmall from '../assets/workshop-landing-small.webp';

const projects = [
  {
    id: 'store-api',
    name: 'Store API',
    description: 'An e-commerce API with 15+ endpoints for accounts, products, inventory, orders, and payments. It uses PostgreSQL row locks to prevent overselling and verifies Paystack payments before marking orders as paid.',
    stack: 'FastAPI · PostgreSQL · Redis · Paystack · Docker',
    href: 'https://github.com/dnlightx/store-api',
  },
  {
    id: 'wallet-ledger',
    name: 'Wallet & Payment Ledger',
    description: 'An NGN wallet sandbox with a double-entry ledger for deposits, transfers, and transaction history. Idempotency keys keep retried requests from posting the same transfer twice.',
    stack: 'Python · FastAPI · PostgreSQL · Redis',
  },
];

const workshopUrl = 'https://workshop.com.ng/';

export default function Projects() {
  return (
    <section id="projects" className="home-section projects" tabIndex={-1} aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Projects</h2>
        <a className="action-link" href="https://github.com/dnlightx">
          View on GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>

      <article className="featured-project" aria-labelledby="workshop-title">
        <div className="featured-copy">
          <div>
            <h3 id="workshop-title">WorkShop</h3>
            <p>
              A study platform for WAEC, NECO, and JAMB exam prep. I built backend APIs,
              authentication, database models, and real-time messaging.
            </p>
          </div>
          <a href={workshopUrl} className="button button-live" aria-label="Visit WorkShop at workshop.com.ng">
            <span className="live-dot" aria-hidden="true" />
            workshop.com.ng <span className="button-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <a href={workshopUrl} className="workshop-preview" aria-label="Open the WorkShop website">
          <img
            src={workshopPreview}
            srcSet={`${workshopPreviewSmall} 800w, ${workshopPreview} 1814w`}
            sizes="(max-width: 34rem) calc(100vw - 4rem), 26rem"
            width="1814"
            height="989"
            loading="lazy"
            decoding="async"
            alt="WorkShop landing page with WAEC, NECO, and JAMB exam prep and a list of recent past papers."
          />
        </a>
      </article>

      <div className="project-grid">
        {projects.map(({ id, name, description, stack, href }) => {
          const Card = href ? 'a' : 'article';

          return (
            <Card key={id} id={id} className="project-card" href={href} tabIndex={href ? undefined : -1} aria-labelledby={`${id}-title`}>
              <h3 id={`${id}-title`}>{name}</h3>
              {href && <span className="project-arrow" aria-hidden="true">↗</span>}
              <p>{description}</p>
              <p className="project-stack">{stack}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
