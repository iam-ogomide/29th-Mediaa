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
              Explore
              <br />
              Our Creative Approach
            </h2>
            <p>Illustrative examples of our creative services.</p>
          </Reveal>
          <Reveal as="article" className="project-card project-product fade-reveal">
            <a className="project-visual" href="mailto:hello@29thmedia.com?subject=Product%20branding%20enquiry" aria-label="Enquire about product branding">
              <img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1100&q=85" alt="Minimal premium bottle product photography" loading="lazy" />
              <span className="visual-shade" />
              <span className="project-product-mark">A</span>
            </a>
            <p className="project-meta">
              <span>Branding</span>
              <i />
              <span>Product</span>
            </p>
            <h3>
              Building Distinctive
              <br className="wide-break" />
              {" "}Product Identities
            </h3>
          </Reveal>
          <Reveal as="article" className="project-card project-app fade-reveal">
            <a className="project-visual" href="mailto:hello@29thmedia.com?subject=Digital%20design%20enquiry" aria-label="Enquire about digital design">
              <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?auto=format&fit=crop&w=1100&q=85" alt="Smartphone displaying a modern mobile application" loading="lazy" />
              <span className="visual-shade" />
              <span className="phone-caption">
                APP
                <br />
                DESIGN
              </span>
            </a>
            <p className="project-meta">
              <span>Digital</span>
              <i />
              <span>Mobile</span>
            </p>
            <h3>
              Digital Experiences
              <br className="wide-break" />
              {" "}Designed for People
            </h3>
          </Reveal>
        </div>
        <div className="works-column works-column-right">
          <Reveal as="article" className="project-card project-identity fade-reveal">
            <a className="project-visual" href="mailto:hello@29thmedia.com?subject=Brand%20identity%20enquiry" aria-label="Enquire about brand identity">
              <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=85" alt="Contemporary workspace and architectural brand environment" loading="lazy" />
              <span className="visual-shade" />
              <span className="pap-mark">
                PAP
                <small>PEOPLE · ARCHITECTURE · PLACE</small>
              </span>
            </a>
            <p className="project-meta">
              <span>Branding</span>
              <i />
              <span>Identity</span>
            </p>
            <h3>
              Creative Identity
              <br className="wide-break" />
              {" "}Across Touchpoints
            </h3>
          </Reveal>
          <Reveal as="article" className="project-card project-architecture fade-reveal">
            <a className="project-visual" href="mailto:hello@29thmedia.com?subject=Campaign%20enquiry" aria-label="Enquire about creative campaigns">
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
              <span>Campaign</span>
              <i />
              <span>Creative</span>
            </p>
            <h3>
              Campaigns That
              <br className="wide-break" />
              {" "}Bring Ideas to Life
            </h3>
          </Reveal>
          <Reveal className="works-footer fade-reveal">
            <p>We strive to develop real-world web solutions that are ideal for small to large projects with bespoke project requirements.</p>
            <a className="more-projects" href="mailto:hello@29thmedia.com?subject=Creative%20services%20enquiry">
              Discuss Your Project{" "}
              <span aria-hidden="true">⊙</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
