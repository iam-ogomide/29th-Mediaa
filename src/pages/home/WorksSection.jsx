import Reveal from '../../components/Reveal.jsx';
export default function WorksSection() {
  return (
    <section className="works-section" id="works" aria-labelledby="works-title">
      <div className="works-grid">
        <div className="works-column works-column-left">
          <Reveal className="works-heading fade-reveal">
            <p className="works-kicker">
              <span className="kicker-icon" aria-hidden="true">✿</span>
              {" "}Creative{" "}
              <span className="kicker-dot">✦</span>
              {" "}Approach
            </p>
            <h2 id="works-title">
              Take A Look At
              <br />
              Our Recent Work
            </h2>
          </Reveal>
          <Reveal as="article" className="project-card project-product fade-reveal">
            <a className="project-visual" href="mailto:hello@29thmedia.com?subject=Enquiry%20about%20the%20product%20branding%20project" aria-label="Enquire about the product branding project">
              <img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1100&q=85" alt="Minimal premium bottle product photography" loading="lazy" />
              <span className="visual-shade" />
              <span className="project-product-mark">A</span>
            </a>
            <p className="project-meta">
              <span>2024</span>
              <i />
              <span>Cary Neville</span>
            </p>
            <h3>
              A Workplace Consultancy Creating
              <br className="wide-break" />
              {" "}Inspiring Environments
            </h3>
          </Reveal>
          <Reveal as="article" className="project-card project-app fade-reveal">
            <a className="project-visual" href="mailto:hello@29thmedia.com?subject=Enquiry%20about%20the%20mobile%20app%20project" aria-label="Enquire about the mobile app project">
              <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?auto=format&fit=crop&w=1100&q=85" alt="Smartphone displaying a modern mobile application" loading="lazy" />
              <span className="visual-shade" />
              <span className="phone-caption">
                APP
                <br />
                DESIGN
              </span>
            </a>
            <p className="project-meta">
              <span>2024</span>
              <i />
              <span>Cary Neville</span>
            </p>
            <h3>
              A Workplace Consultancy Creating
              <br className="wide-break" />
              {" "}Inspiring Environments
            </h3>
          </Reveal>
        </div>
        <div className="works-column works-column-right">
          <Reveal as="article" className="project-card project-identity fade-reveal">
            <a className="project-visual" href="mailto:hello@29thmedia.com?subject=Enquiry%20about%20the%20brand%20identity%20project" aria-label="Enquire about the brand identity project">
              <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=85" alt="Contemporary workspace and architectural brand environment" loading="lazy" />
              <span className="visual-shade" />
              <span className="pap-mark">
                PAP
                <small>PEOPLE · ARCHITECTURE · PLACE</small>
              </span>
            </a>
            <p className="project-meta">
              <span>2024</span>
              <i />
              <span>Cary Neville</span>
            </p>
            <h3>
              A Workplace Consultancy Creating
              <br className="wide-break" />
              {" "}Inspiring Environments
            </h3>
          </Reveal>
          <Reveal as="article" className="project-card project-architecture fade-reveal">
            <a className="project-visual" href="mailto:hello@29thmedia.com?subject=Enquiry%20about%20the%20architecture%20campaign" aria-label="Enquire about the architecture campaign project">
              <img src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1100&q=85" alt="Bold modern architecture with geometric forms" loading="lazy" />
              <span className="visual-shade" />
              <span className="tac-poster">
                <b>TAC!</b>
                <span>
                  Festival de
                  <br />
                  Arquitectura
                  <br />
                  Urbana
                </span>
              </span>
            </a>
            <p className="project-meta">
              <span>2024</span>
              <i />
              <span>Cary Neville</span>
            </p>
            <h3>
              A Workplace Consultancy Creating
              <br className="wide-break" />
              {" "}Inspiring Environments
            </h3>
          </Reveal>
          <Reveal className="works-footer fade-reveal">
            <p>We strive to develop real-world web solutions that are ideal for small to large projects with bespoke project requirements.</p>
            <a className="more-projects" href="mailto:hello@29thmedia.com?subject=Show%20me%20more%2029th%20Media%20projects">
              More Projects{" "}
              <span aria-hidden="true">⊙</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
