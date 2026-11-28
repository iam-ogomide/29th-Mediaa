import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import HeroRotator from '../components/HeroRotator.jsx';
import Reveal from '../components/Reveal.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import './Contact.css';

const SERVICES = ['Brand Strategy', 'Brand Identity', 'Web Development', 'Content and Video Production', 'Social Media', 'Email Marketing', 'Paid Advertising', 'Printing and Brand Materials'];
const BUDGETS = ['Under ₦150,000', '₦150,000 – ₦249,999', '₦250,000 – ₦379,999', '₦380,000 – ₦579,999', '₦580,000+', 'Not sure yet'];
const FAQS = [
  { q: 'How quickly will you reply?', a: 'We reply to every message within one business day, usually much sooner.' },
  { q: 'Do you work with small teams?', a: 'Yes. Our plans start with essential tools and expert guidance for early-stage brands, and scale up to custom enterprise work.' },
  { q: 'What happens after I send a message?', a: 'We read your brief, reply with a few questions, and book a short call. After that you get a clear proposal with scope and pricing.' },
  { q: 'Is there any hidden pricing?', a: <>No. Every plan lists exactly what is included. See the <Link to="/#pricing">pricing section</Link> for details.</> },
];

// Replace this with a real request (your backend, Formspree, EmailJS, etc.) when you are ready to receive messages.
function sendMessage(data) {
  console.info('Contact form submission:', data);
  return new Promise((resolve) => window.setTimeout(resolve, 700));
}

function validate(name, value) {
  const v = value.trim();
  if (!v) return 'This field is required.';
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email address.';
  if (name === 'message' && v.length < 10) return 'Please write at least 10 characters.';
  return '';
}

export default function Contact() {
  usePageTitle('Contact — 29th Media', 'Tell us about your project. The 29th Media team replies within one business day.');

  const formRef = useRef(null);
  const [values, setValues] = useState({ name: '', email: '', company: '', budget: '', message: '' });
  const [services, setServices] = useState([]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: '', error: false });
  const [sending, setSending] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);

  const REQUIRED = ['name', 'email', 'message'];
  const check = (name, value) => setErrors((e) => ({ ...e, [name]: validate(name, value) }));

  const change = (event) => {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) check(name, value);
  };
  const blur = (event) => {
    const { name, value } = event.target;
    if (REQUIRED.includes(name)) check(name, value);
  };
  const toggleService = (value) => setServices((list) => (list.includes(value) ? list.filter((s) => s !== value) : [...list, value]));

  async function submit(event) {
    event.preventDefault();
    setStatus({ text: '', error: false });
    const next = {};
    REQUIRED.forEach((n) => { next[n] = validate(n, values[n]); });
    setErrors(next);
    const firstBad = REQUIRED.find((n) => next[n]);
    if (firstBad) { formRef.current.elements[firstBad].focus(); return; }

    setSending(true);
    setStatus({ text: 'Sending…', error: false });
    try {
      await sendMessage({ ...values, services });
      setValues({ name: '', email: '', company: '', budget: '', message: '' });
      setServices([]);
      setErrors({});
      setStatus({ text: 'Thanks! Your message is in. We will reply within one business day.', error: false });
    } catch {
      setStatus({ text: 'Something went wrong. Please email hello@29thmedia.com instead.', error: true });
    } finally {
      setSending(false);
    }
  }

  const field = (name, id, label, props = {}) => (
    <div className={`ct-field${errors[name] ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {props.as === 'textarea'
        ? <textarea id={id} name={name} rows={5} value={values[name]} onChange={change} onBlur={blur} aria-invalid={errors[name] ? 'true' : 'false'} aria-describedby={`${id}-error`} placeholder={props.placeholder} />
        : <input id={id} name={name} type={props.type || 'text'} autoComplete={props.autoComplete} value={values[name]} onChange={change} onBlur={blur} aria-invalid={errors[name] ? 'true' : 'false'} aria-describedby={`${id}-error`} placeholder={props.placeholder} />}
      <span className="ct-error" id={`${id}-error`}>{errors[name]}</span>
    </div>
  );

  return (
    <>
      <main className="page-shell ct-shell">
        <div className="ambient ambient-left"></div>
        <div className="ambient ambient-bottom"></div>
        <span className="spark spark-left" aria-hidden="true"></span>
        <span className="spark spark-right" aria-hidden="true"></span>
        <Navbar />

        <section className="ct-hero" id="top">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>
          <span className="ct-pill">Contact Us</span>
          <HeroRotator variants={[
            { title: <>Let’s build something<br className="desktop-break" /> bold together</>, copy: 'Tell us about your project and we will get back to you within one business day.' },
            { title: <>Have an idea?<br className="desktop-break" /> Let’s hear it</>, copy: 'Share a few details about your goals and we will shape a plan around them.' },
            { title: <>Your next chapter<br className="desktop-break" /> starts here</>, copy: 'Whether it is a launch or a rebrand, we are ready to help you make it happen.' },
            { title: <>Talk to a team that<br className="desktop-break" /> gets it</>, copy: 'No pressure and no jargon, just a friendly conversation about what you need.' },
          ]} />
        </section>
      </main>

      <section className="ct-main" aria-labelledby="form-title">
        <div className="ct-layout">
          <Reveal as="aside" className="ct-info ct-reveal" aria-label="Contact details">
            <p className="section-eyebrow">Get in touch</p>
            <h2>Talk to a real person</h2>
            <p className="ct-info-copy">No bots, no forms that disappear. Send a message and someone on the team will reply.</p>
            <ul className="ct-info-list">
              <li>
                <span className="ct-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 5.5L20 8" /></svg></span>
                <div><span className="ct-info-label">Email</span><a href="mailto:hello@29thmedia.com">hello@29thmedia.com</a></div>
              </li>
              <li>
                <span className="ct-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg></span>
                <div><span className="ct-info-label">Phone</span><a href="tel:+2349014791801">+234 901 479 1801</a></div>
              </li>
              <li>
                <span className="ct-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-10.8a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Z" /><circle cx="12" cy="10" r="2.3" /></svg></span>
                <div><span className="ct-info-label">Office</span><span>19 Fola Osibo, Off Adebayo Doherty, Lekki Phase 1</span></div>
              </li>
            </ul>
            <div className="ct-response">
              <i aria-hidden="true"></i>
              <span>Average reply time: <strong>under 24 hours</strong></span>
            </div>
          </Reveal>

          <Reveal className="ct-form-card ct-reveal" delay={70}>
            <h2 id="form-title">Start a conversation</h2>
            <form className="ct-form" id="contactForm" noValidate ref={formRef} onSubmit={submit}>
              <div className="ct-row">
                {field('name', 'ctName', 'Full name', { autoComplete: 'name', placeholder: 'Jane Doe' })}
                {field('email', 'ctEmail', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'jane@company.com' })}
              </div>

              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="ctCompany">Company <span className="ct-optional">(optional)</span></label>
                  <input id="ctCompany" name="company" type="text" autoComplete="organization" placeholder="Your company" value={values.company} onChange={change} />
                </div>
                <div className="ct-field">
                  <label htmlFor="ctBudget">Monthly budget</label>
                  <select id="ctBudget" name="budget" value={values.budget} onChange={change}>
                    <option value="">Select a range</option>
                    {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>

              <fieldset className="ct-field ct-services">
                <legend>What do you need help with?</legend>
                <div className="ct-chips">
                  {SERVICES.map((s) => (
                    <label className="ct-chip" key={s}>
                      <input type="checkbox" name="services" value={s} checked={services.includes(s)} onChange={() => toggleService(s)} />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {field('message', 'ctMessage', 'Tell us about your project', { as: 'textarea', placeholder: 'What are you building, and what does success look like?' })}

              <div className="ct-submit-row">
                <button className="button button-primary ct-submit" type="submit" disabled={sending}>Send Message <span aria-hidden="true">→</span></button>
                <p className={`ct-form-status${status.error ? ' is-error' : ''}`} id="ctStatus" role="status" aria-live="polite">{status.text}</p>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="ct-faq" aria-labelledby="faq-title">
        <Reveal className="ct-faq-head ct-reveal">
          <p className="ct-kicker">FAQ</p>
          <h2 id="faq-title">Questions we<br />hear a lot</h2>
        </Reveal>
        <div className="ct-faq-list">
          {FAQS.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <Reveal as="article" className={`ct-faq-item ct-reveal${isOpen ? ' is-open' : ''}`} delay={(i % 4) * 70} key={item.q}>
                <h3>
                  <button className="ct-faq-trigger" id={`faq-t${i + 1}`} type="button" aria-expanded={isOpen} aria-controls={`faq-p${i + 1}`} onClick={() => setOpenFaq(isOpen ? -1 : i)}>
                    <span>{item.q}</span><span className="ct-faq-plus" aria-hidden="true"></span>
                  </button>
                </h3>
                <div className="ct-faq-panel" id={`faq-p${i + 1}`} role="region" aria-labelledby={`faq-t${i + 1}`}><div><p>{item.a}</p></div></div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Footer />
    </>
  );
}
