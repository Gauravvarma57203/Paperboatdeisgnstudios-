import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Button from '../components/common/Button.jsx';
import Field from '../components/common/Field.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeader from '../components/common/SectionHeader.jsx';
import { useBrief } from '../context/BriefContext.jsx';
import { BRIEF, CONTACT, LOCATIONS, SECTIONS } from '../data/site.js';
import { composeBrief, mailtoUrl, validateBrief, whatsappUrl } from '../lib/brief.js';
import useMagnetic from '../hooks/useMagnetic.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import styles from './Contact.module.css';

const EMPTY = { type: BRIEF.types[0].value, name: '', brand: '', email: '', brief: '' };
const FIELD_ORDER = ['name', 'email', 'brief'];

function WaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </svg>
  );
}

function Step({ n, title, children, as: Tag = 'div', ...rest }) {
  const Head = Tag === 'fieldset' ? 'legend' : 'div';
  return (
    <Tag className={styles.step} {...rest}>
      <Head className={styles.stepH}>
        <b>{String(n).padStart(2, '0')}</b> {title}
      </Head>
      {children}
    </Tag>
  );
}

/* The brief builder: type tiles, fields with inline validation, live preview, send buttons. */
function BriefForm() {
  const { request } = useBrief();
  const reduced = useReducedMotion();
  const magnetic = useMagnetic();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false); // validate live only after the first send attempt
  const [status, setStatus] = useState('');
  const [shake, setShake] = useState(0);
  const formRef = useRef(null);
  const nameRef = useRef(null);

  const message = composeBrief(values);

  /* "Start a brief" in Capabilities: pick the type (if any), then focus the name field */
  useEffect(() => {
    if (!request.n) return undefined;
    if (request.type) setValues((v) => ({ ...v, type: request.type }));
    const t = setTimeout(() => nameRef.current?.focus({ preventScroll: true }), reduced ? 0 : 900);
    return () => clearTimeout(t);
  }, [request, reduced]);

  /* Shake every invalid field after a failed send */
  useLayoutEffect(() => {
    if (!shake || reduced) return;
    formRef.current?.querySelectorAll('[aria-invalid="true"]').forEach((el) =>
      el.animate(
        [{ transform: 'none' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }],
        { duration: 500 },
      ),
    );
  }, [shake, reduced]);

  const set = (key) => (e) => {
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    setStatus('');
    if (tried) setErrors(validateBrief(next));
  };

  const send = (channel) => {
    const errs = validateBrief(values);
    setTried(true);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setShake((s) => s + 1);
      setStatus('');
      const first = FIELD_ORDER.find((k) => errs[k]);
      document.getElementById(`brief-${first}`)?.focus();
      return;
    }
    if (channel === 'wa') {
      window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
      setStatus('Opening WhatsApp with your brief…');
    } else {
      window.location.href = mailtoUrl(values, message);
      setStatus('Opening your mail app…');
    }
  };

  return (
    <form ref={formRef} className={styles.brief} noValidate onSubmit={(e) => e.preventDefault()} aria-label="Project brief">
      <Step n={1} title={BRIEF.steps[0]} as="fieldset">
        <div className={styles.types}>
          {BRIEF.types.map((t, i) => (
            <div key={t.value} className={styles.type}>
              <input
                type="radio"
                name="brief-type"
                id={`brief-type-${i}`}
                value={t.value}
                checked={values.type === t.value}
                onChange={set('type')}
              />
              <label htmlFor={`brief-type-${i}`}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                  dangerouslySetInnerHTML={{ __html: t.icon }}
                />
                {t.value}
                <span className={styles.dot} aria-hidden="true" />
              </label>
            </div>
          ))}
        </div>
      </Step>

      <Step n={2} title={BRIEF.steps[1]}>
        <div className={styles.fields}>
          <Field
            id="brief-name"
            ref={nameRef}
            label={BRIEF.fields.name.label}
            autoComplete="name"
            required
            value={values.name}
            onChange={set('name')}
            error={errors.name}
          />
          <Field
            id="brief-brand"
            label={BRIEF.fields.brand.label}
            autoComplete="organization"
            value={values.brand}
            onChange={set('brand')}
          />
          <Field
            id="brief-email"
            className={styles.full}
            label={BRIEF.fields.email.label}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set('email')}
            error={errors.email}
          />
        </div>
      </Step>

      <Step n={3} title={BRIEF.steps[2]}>
        <Field
          id="brief-brief"
          multiline
          label={BRIEF.fields.brief.label}
          max={BRIEF.fields.brief.max}
          required
          value={values.brief}
          onChange={set('brief')}
          error={errors.brief}
        />
      </Step>

      <Step n={4} title={BRIEF.steps[3]}>
        <div className={styles.send}>
          <Button variant="wa" onClick={() => send('wa')} {...magnetic}>
            <WaIcon />
            {BRIEF.sendWhatsapp}
          </Button>
          <Button variant="ghost" onClick={() => send('email')} {...magnetic}>
            <span aria-hidden="true">✉</span> {BRIEF.sendEmail}
          </Button>
        </div>
        <p className={styles.status} role="status">
          {status}
        </p>
        <div className={styles.preview}>
          <div className={styles.previewH}>
            <span>
              <i aria-hidden="true" />
              {BRIEF.previewLabel}
            </span>
            <span>{values.type}</span>
          </div>
          <pre>{message}</pre>
        </div>
      </Step>
    </form>
  );
}

/* (07) Contact Us — brief builder on the left, studio + direct-line cards on the right. */
export default function Contact() {
  const copy = SECTIONS.contact;
  const { hq, branch } = LOCATIONS;
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader n={copy.n} label={copy.label} title={copy.title} lede={copy.lede} titleId="contact-title" />

        <div className={styles.grid}>
          <Reveal>
            <BriefForm />
          </Reveal>

          <div className={styles.info}>
            <Reveal delay={0.05} className={styles.card}>
              <p className={styles.k}>{hq.k}</p>
              <p className={styles.v}>{hq.v}</p>
              <address>
                {hq.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <a className={styles.lnk} href={hq.mapUrl} target="_blank" rel="noopener noreferrer">
                {hq.mapLabel}
              </a>
            </Reveal>
            <Reveal delay={0.1} className={styles.card}>
              <p className={styles.k}>{branch.k}</p>
              <p className={styles.v}>{branch.v}</p>
              <address>
                {branch.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              {branch.mapUrl && (
                <a className={styles.lnk} href={branch.mapUrl} target="_blank" rel="noopener noreferrer">
                  {branch.mapLabel}
                </a>
              )}
            </Reveal>
            <Reveal delay={0.15} className={`${styles.card} ${styles.direct}`}>
              <p className={styles.k}>Direct lines</p>
              <a href={`mailto:${CONTACT.email}`}>
                <span>Email</span>
                <span>{CONTACT.email}</span>
              </a>
              <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <span>WhatsApp</span>
                <span>{CONTACT.phoneDisplay}</span>
              </a>
              <a href={`tel:${CONTACT.phoneTel}`}>
                <span>Call</span>
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
