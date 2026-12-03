import { BRIEF, CONTACT } from '../data/site.js';

/* Pure helpers for the Contact brief builder: compose, validate, and build the send links. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_BRIEF = 10;

/** The message text shown in the live preview and sent by WhatsApp / email. */
export function composeBrief({ type, name, brand, email, brief }) {
  const lines = [
    'Hello Paperboat Design Studios 👋',
    '',
    `Project type: ${type}`,
    `Name: ${name.trim() || '—'}`,
    `Brand / Company: ${brand.trim() || '—'}`,
  ];
  if (email.trim()) lines.push(`Email: ${email.trim()}`);
  lines.push('', 'Brief:', brief.trim() || '—', '', '— Sent from the Paperboat website');
  return lines.join('\n');
}

/** Returns { field: message } for every invalid field (empty object when valid). */
export function validateBrief({ name, email, brief }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please add your name.';
  if (brief.trim().length < MIN_BRIEF) errors.brief = `Tell us a little more — at least ${MIN_BRIEF} characters.`;
  if (email.trim() && !EMAIL_RE.test(email.trim())) errors.email = 'That email address looks off.';
  return errors;
}

export const whatsappUrl = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailtoUrl = (values, text) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(BRIEF.emailSubject(values.type, values.brand.trim()))}&body=${encodeURIComponent(text)}`;
