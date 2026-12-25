import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronDown,
  Compass,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Menu,
  Plane,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { DualNationGlobe } from './components/DualNationGlobe';
import officeImage from './assets/images/au_nz_consulting_office_1790127399920.jpg';
import melbourneImage from './assets/images/melbourne_skyline_dusk_1790127387495.jpg';

const destinations = [
  {
    name: 'Australia',
    eyebrow: 'Explore new horizons',
    title: 'Discover opportunities in Australia.',
    copy: 'Explore available visa pathways for visiting, studying, working, or joining eligible family members.',
    cta: 'Explore Australia visas',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'New Zealand',
    eyebrow: 'Find your next chapter',
    title: 'Make New Zealand your next destination.',
    copy: 'Discover visa options for visiting, studying, working, or exploring other eligible pathways.',
    cta: 'Explore New Zealand visas',
    image: 'https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1600&q=85',
  },
];

const australiaServices = [
  ['Visitor Visa', 'For eligible short stays, tourism, or visiting family.', 'Plane'],
  ['Student Visa', 'For approved study plans at eligible institutions.', 'GraduationCap'],
  ['Temporary Work Visa', 'Explore work pathways tied to an eligible role or sponsor.', 'BriefcaseBusiness'],
  ['Employer-Sponsored Visa', 'Understand employer and skills-based sponsorship options.', 'Building2'],
  ['Skilled Migration Visa', 'Review points-tested and skilled pathway considerations.', 'Compass'],
  ['Partner & Family Visa', 'Explore eligible pathways to join a family member or partner.', 'HeartHandshake'],
] as const;

const nzServices = [
  ['Visitor Visa', 'For approved short visits, tourism, or time with loved ones.', 'Plane'],
  ['Student Visa', 'For eligible study programmes with approved providers.', 'GraduationCap'],
  ['Accredited Employer Work Visa', 'Explore work options linked to accredited employers.', 'BriefcaseBusiness'],
  ['Skilled Residence Pathways', 'Review potentially relevant residence options.', 'Compass'],
  ['Partner & Family Visa', 'Consider family and partner residence pathways.', 'HeartHandshake'],
  ['Other applicable categories', 'Discuss less common or changing visa options.', 'Sparkles'],
] as const;

const gallery = [
  ['Sydney', 'Australia', 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=85'],
  ['Melbourne', 'Australia', melbourneImage],
  ['Brisbane', 'Australia', 'https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=900&q=85'],
  ['Auckland', 'New Zealand', 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=900&q=85'],
  ['Queenstown', 'New Zealand', 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=85'],
  ['Wellington', 'New Zealand', 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85'],
  ['Milford Sound', 'New Zealand', 'https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=900&q=85'],
] as const;

const faqs = [
  ['What types of visas can I get assistance with?', 'We can help applicants understand commonly sought visitor, study, work, family, skilled migration, and residence pathways for Australia and New Zealand. The options depend on your circumstances and current government criteria.'],
  ['Can I apply for a visa from outside my home country?', 'In some situations, yes. Your residence, citizenship, where you are applying from, and the specific visa can all matter. We recommend confirming current rules with the relevant immigration authority.'],
  ['How do I know which visa pathway may suit me?', 'A structured assessment considers your destination, purpose, residence, qualifications, experience, and family circumstances. It does not guarantee eligibility or determine the final application outcome.'],
  ['What documents will I need?', 'Document requirements vary significantly by visa category and applicant circumstances. We help organise a practical checklist and review the documents you provide, while the responsible authority makes the final decision.'],
  ['How long does a visa application take?', 'Processing times change and depend on the visa, application volume, and individual circumstances. Refer to the Australia and New Zealand official immigration websites for current estimates.'],
  ['Can you assist with both Australia and New Zealand?', 'Yes. We can help you understand possible options for either destination, or compare pathways where your plans are not yet settled.'],
  ['Does submitting an assessment guarantee visa approval?', 'No. An assessment is an inquiry and planning step only. Visa decisions are made solely by the relevant government immigration authority.'],
  ['How do I get started?', 'Complete the visa assessment form below. Provide as much relevant detail as possible so an adviser can review your inquiry and explain suitable next steps.'],
] as const;

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`brand ${inverse ? 'brand-inverse' : ''}`} href="#top" aria-label="Trans-Tasman Journeys home">
      <svg viewBox="0 0 48 48" role="img" aria-label="Trans-Tasman Journeys logo">
        <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M9 29c8-2 13-8 17-17 4 9 9 13 17 15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="26" cy="12" r="2.7" fill="#D8AD62" />
        <circle cx="43" cy="27" r="2.7" fill="#55D6C2" />
        <path d="M16 35c5-3 10-3 16 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>
        <strong>Trans-Tasman</strong>
        <small>Journeys</small>
      </span>
    </a>
  );
}

function VisaAssessment() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState({
    destination: '',
    purpose: '',
    residence: '',
    citizenship: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [error, setError] = useState('');

  const update = (key: keyof typeof values, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const next = () => {
    setError('');
    if (step === 0 && !values.destination) return setError('Please select a destination.');
    if (step === 1 && !values.purpose) return setError('Please select a purpose.');
    if (step === 2 && (!values.residence || !values.citizenship)) return setError('Please complete your residence and citizenship details.');
    if (step === 3) {
      if (!values.name.trim() || !/^\S+@\S+\.\S+$/.test(values.email)) return setError('Please enter your name and a valid email address.');
    }
    setStep((current) => Math.min(4, current + 1));
  };

  if (submitted) {
    return (
      <div className="assessment-success" role="status">
        <div className="success-mark"><Check size={30} /></div>
        <p className="eyebrow">Inquiry received</p>
        <h3>Thank you, {values.name.split(' ')[0]}.</h3>
        <p>Your assessment information has been prepared for review. This confirmation does not constitute an application or eligibility approval.</p>
        <button className="button button-dark" onClick={() => { setSubmitted(false); setStep(0); }}>Start another assessment</button>
      </div>
    );
  }

  const titles = [
    'Where do you want to go?',
    'What is your purpose?',
    'Where are you applying from?',
    'Tell us about yourself.',
    'Review your information.',
  ];

  return (
    <div className="assessment-shell">
      <div className="assessment-progress" aria-label={`Step ${step + 1} of 5`}>
        {[0, 1, 2, 3, 4].map((item) => <span key={item} className={item <= step ? 'active' : ''} />)}
      </div>
      <div className="assessment-heading">
        <div>
          <p className="eyebrow">Step {step + 1} of 5</p>
          <h3>{titles[step]}</h3>
        </div>
        {step > 0 && <button className="back-link" onClick={() => setStep(step - 1)}>Back</button>}
      </div>

      {step === 0 && (
        <div className="choice-grid">
          {['Australia', 'New Zealand', 'Both / Not sure yet'].map((item) => (
            <button key={item} className={`choice-card ${values.destination === item ? 'selected' : ''}`} onClick={() => update('destination', item)}>
              <span className="choice-icon">{item === 'Australia' ? 'AU' : item === 'New Zealand' ? 'NZ' : '??'}</span>
              <strong>{item}</strong>
              <span className="choice-check"><Check size={16} /></span>
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="choice-grid purpose-grid">
          {['Tourism / Holiday', 'Study', 'Work', 'Family / Partner', 'Skilled Migration', 'Other'].map((item) => (
            <button key={item} className={`choice-card compact ${values.purpose === item ? 'selected' : ''}`} onClick={() => update('purpose', item)}>
              <strong>{item}</strong>
              <span className="choice-check"><Check size={16} /></span>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="form-grid">
          <label>Country of residence
            <input list="countries" value={values.residence} onChange={(event) => update('residence', event.target.value)} placeholder="Search or enter country" />
          </label>
          <label>Country of citizenship
            <input list="countries" value={values.citizenship} onChange={(event) => update('citizenship', event.target.value)} placeholder="Search or enter country" />
          </label>
          <datalist id="countries">
            {['Australia', 'Bangladesh', 'Canada', 'China', 'India', 'Indonesia', 'Ireland', 'Malaysia', 'Nepal', 'New Zealand', 'Philippines', 'Singapore', 'South Africa', 'United Kingdom', 'United States', 'Vietnam'].map((country) => <option key={country} value={country} />)}
          </datalist>
        </div>
      )}

      {step === 3 && (
        <div className="form-grid">
          <label>Full name<input value={values.name} onChange={(event) => update('name', event.target.value)} placeholder="Your full name" /></label>
          <label>Email address<input type="email" value={values.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" /></label>
          <label>Phone number (optional)<input type="tel" value={values.phone} onChange={(event) => update('phone', event.target.value)} placeholder="+ Country code" /></label>
          <label className="full">Additional information<textarea value={values.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Share relevant plans, timing, or questions." /></label>
        </div>
      )}

      {step === 4 && (
        <div className="review-grid">
          {[
            ['Destination', values.destination],
            ['Purpose', values.purpose],
            ['Residence', values.residence],
            ['Citizenship', values.citizenship],
            ['Name', values.name],
            ['Email', values.email],
            ['Phone', values.phone || 'Not provided'],
          ].map(([label, value]) => (
            <div key={label}><small>{label}</small><strong>{value}</strong></div>
          ))}
        </div>
      )}

      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="assessment-actions">
        {step < 4 ? (
          <button className="button button-dark" onClick={next}>Continue <ArrowRight size={17} /></button>
        ) : (
          <button className="button button-dark" onClick={() => setSubmitted(true)}>Submit visa inquiry <ArrowRight size={17} /></button>
        )}
      </div>
      <p className="privacy-note"><ShieldCheck size={15} /> By submitting, you consent to being contacted about this inquiry. This form is not an official visa application.</p>
    </div>
  );
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.max(0, Math.min(1, window.scrollY / total)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div id="top" className="site-shell">
      <header className="nav-wrap">
        <nav className="navbar" aria-label="Main navigation">
          <Brand />
          <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Visa services</a>
            <a href="#destinations" onClick={closeMenu}>Destinations</a>
            <a href="#process" onClick={closeMenu}>How it works</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a className="nav-cta" href="#assessment" onClick={closeMenu}>Start assessment</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="globe-layer" aria-hidden="true">
            <DualNationGlobe scrollProgress={scrollProgress} />
          </div>
          <div className="hero-shade" />
          <motion.div className="hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="hero-kicker"><span /> International visa guidance</p>
            <h1 id="hero-title">Your journey to <em>Australia</em> &amp; <em>New Zealand</em> starts here.</h1>
            <p className="hero-copy">Explore your opportunities with professional visa application guidance and personalised support throughout your journey.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#assessment">Start your visa assessment <ArrowRight size={18} /></a>
              <a className="button button-ghost" href="#services">Explore visa services</a>
            </div>
            <div className="trust-strip">
              <span><ShieldCheck size={16} /> Transparent process</span>
              <span><UsersRound size={16} /> Personal guidance</span>
              <span><Compass size={16} /> International support</span>
            </div>
          </motion.div>
          <div className="destination-tags" aria-hidden="true">
            <span className="tag-au"><i /> Australia</span>
            <span className="tag-nz"><i /> New Zealand</span>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><span>Discover</span><ChevronDown size={18} /></a>
        </section>

        <section id="about" className="light-section intro-section">
          <div className="section-heading centered">
            <p className="eyebrow">Guidance with purpose</p>
            <h2>Your global journey, guided with confidence.</h2>
            <p>We help applicants understand their visa options, prepare documents thoughtfully, and navigate each stage with clear, organised communication.</p>
          </div>
          <div className="feature-grid">
            {[
              [Compass, 'Personalised Guidance', 'Your destination, purpose, and circumstances shape the questions we explore.'],
              [FileCheck2, 'Document Preparation Support', 'Create practical document checklists and review submissions for completeness.'],
              [BriefcaseBusiness, 'Application Assistance', 'Move through the process with organised steps and clear next actions.'],
              [HeartHandshake, 'Transparent Communication', 'Understand what can be supported, what is uncertain, and how decisions are made.'],
            ].map(([Icon, title, copy]) => (
              <article className="feature-card" key={title as string}>
                <div className="feature-icon">{React.createElement(Icon as React.ElementType, { size: 24 })}</div>
                <h3>{title as string}</h3>
                <p>{copy as string}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="destinations" className="light-section destination-section">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">Choose your destination</p><h2>Where could life take you next?</h2></div>
            <p>Explore two remarkable destinations with a considered, destination-specific approach.</p>
          </div>
          <div className="destination-grid">
            {destinations.map((destination) => (
              <article className="destination-card" key={destination.name}>
                <img src={destination.image} alt={`Scenic landscape representing ${destination.name}`} loading="lazy" />
                <div className="destination-overlay" />
                <div className="destination-content">
                  <p>{destination.eyebrow}</p>
                  <h3>{destination.title}</h3>
                  <span>{destination.copy}</span>
                  <a href="#services">{destination.cta} <ArrowRight size={17} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="light-section services-section">
          <div className="section-heading centered">
            <p className="eyebrow">Visa services</p>
            <h2>Explore pathways by destination.</h2>
            <p>Visa categories and eligibility rules change. Our role is to help you understand general options and direct you to current official guidance.</p>
          </div>
          <div className="service-panels">
            {[
              ['Australia', australiaServices, '#55D6C2'],
              ['New Zealand', nzServices, '#D8AD62'],
            ].map(([country, services, accent]) => (
              <div className="service-panel" key={country as string} style={{ '--accent': accent } as React.CSSProperties}>
                <div className="service-panel-heading">
                  <span>{country === 'Australia' ? 'AU' : 'NZ'}</span>
                  <h3>{country as string}</h3>
                </div>
                <div className="service-list">
                  {(services as readonly (readonly [string, string, string])[]).map(([title, copy, icon]) => (
                    <article key={title}>
                      <div className="service-icon">
                        {icon === 'GraduationCap' ? <GraduationCap /> : icon === 'BriefcaseBusiness' ? <BriefcaseBusiness /> : icon === 'Building2' ? <Building2 /> : icon === 'Compass' ? <Compass /> : icon === 'HeartHandshake' ? <HeartHandshake /> : icon === 'Sparkles' ? <Sparkles /> : <Plane />}
                      </div>
                      <div><h4>{title}</h4><p>{copy}</p></div>
                      <a href="#assessment" aria-label={`Learn more about ${title}`}><ArrowRight size={18} /></a>
                    </article>
                  ))}
                </div>
                <a className="official-link" href={country === 'Australia' ? 'https://immi.homeaffairs.gov.au/' : 'https://www.immigration.govt.nz/'} target="_blank" rel="noreferrer">Visit the official immigration website <ArrowRight size={15} /></a>
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="process-section">
          <div className="section-heading centered">
            <p className="eyebrow">The journey</p>
            <h2>A clear process from first conversation to next step.</h2>
          </div>
          <div className="process-timeline">
            {[
              ['01', 'Initial assessment', 'Understand your destination, purpose, and circumstances.'],
              ['02', 'Visa pathway review', 'Review potentially relevant options and eligibility considerations.'],
              ['03', 'Document preparation', 'Organise and review the required supporting documents.'],
              ['04', 'Application support', 'Guide you through the appropriate process with clear updates.'],
            ].map(([number, title, copy]) => (
              <article key={number}>
                <div className="step-number">{number}</div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="assessment" className="assessment-section">
          <div className="assessment-intro">
            <p className="eyebrow">Visa assessment</p>
            <h2>Start with a few simple questions.</h2>
            <p>Share your plans to begin a structured inquiry. A consultation does not determine eligibility or guarantee a visa outcome.</p>
            <div className="assessment-points">
              <span><Check size={16} /> Takes only a few minutes</span>
              <span><Check size={16} /> Clear next-step guidance</span>
              <span><Check size={16} /> No commitment required</span>
            </div>
          </div>
          <VisaAssessment />
        </section>

        <section className="why-section">
          <div className="why-image">
            <img src={officeImage} alt="Professional visa consultation in a modern office" loading="lazy" />
          </div>
          <div className="why-content">
            <p className="eyebrow">Why choose us</p>
            <h2>More than visa assistance. A partner in your journey.</h2>
            <p>Every move begins with individual circumstances. We focus on careful preparation, honest communication, and a process you can understand.</p>
            <ul>
              {['Individual attention', 'Clear communication', 'Organised documentation', 'Destination-specific guidance', 'Transparent service information', 'Support throughout the process'].map((item) => (
                <li key={item}><Check size={17} /> {item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="gallery-section">
          <div className="gallery-heading">
            <div><p className="eyebrow">Destination experience</p><h2>Two countries. Endless possibilities.</h2></div>
            <p>Explore the cities and landscapes that shape life across Australia and New Zealand.</p>
          </div>
          <div className="gallery-track" tabIndex={0}>
            {gallery.map(([name, country, image]) => (
              <article className="gallery-card" key={name}>
                <img src={image} alt={`${name}, ${country}`} loading="lazy" />
                <div><small>{country}</small><h3>{name}</h3></div>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="faq-section">
          <div className="faq-heading">
            <p className="eyebrow">Questions answered</p>
            <h2>What applicants often ask.</h2>
            <p>For requirements and current processing information, always confirm directly with the official immigration authority.</p>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <article className={openFaq === index ? 'open' : ''} key={question}>
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
                  <span>{question}</span><ChevronDown size={20} />
                </button>
                <div><p>{answer}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <div className="final-cta-image" />
          <div className="final-cta-content">
            <p className="eyebrow">The next step starts here</p>
            <h2>Your next destination is closer than you think.</h2>
            <p>Start exploring your options for Australia and New Zealand. Take the next step with confidence and clear guidance.</p>
            <div>
              <a className="button button-gold" href="#assessment">Start your visa assessment <ArrowRight size={18} /></a>
              <a className="button button-ghost" href="mailto:hello@example.com">Talk to our team</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand inverse />
            <p>Professional visa application guidance for journeys to Australia and New Zealand.</p>
          </div>
          <div><h3>Explore</h3><a href="#about">About us</a><a href="#destinations">Destinations</a><a href="#process">How it works</a><a href="#faq">FAQs</a></div>
          <div><h3>Visa services</h3><a href="#services">Australia visas</a><a href="#services">New Zealand visas</a><a href="#assessment">Visa assessment</a></div>
          <div><h3>Official guidance</h3><a href="https://immi.homeaffairs.gov.au/" target="_blank" rel="noreferrer">Australia immigration</a><a href="https://www.immigration.govt.nz/" target="_blank" rel="noreferrer">New Zealand immigration</a></div>
        </div>
        <div className="footer-bottom">
          <p>Visa decisions are made by the relevant government immigration authorities.</p>
          <div><a href="#top">Privacy policy</a><a href="#top">Terms</a><a href="#top">Visa disclaimer</a></div>
        </div>
      </footer>
    </div>
  );
}
