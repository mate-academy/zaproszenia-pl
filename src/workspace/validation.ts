import { DISPOSABLE_DOMAINS } from '../config/disposableDomains';
import type { Workspace } from './types';

export const MAX_EMAIL_LENGTH = 254;

export type EmailValidationResult =
  | { ok: true; email: string }
  | { ok: false; error: string };

export function validateInviteEmail(rawEmail: string, workspace: Workspace): EmailValidationResult {
  const email = rawEmail.trim().toLowerCase();

  if (email === '') {
    return { ok: false, error: 'Podaj adres e-mail.' };
  }

  if (email.length > MAX_EMAIL_LENGTH) {
    return { ok: false, error: 'Adres e-mail może mieć najwyżej 254 znaki.' };
  }

  const parts = email.split('@');
  const [localPart, domain] = parts;

  if (parts.length !== 2 || localPart === '') {
    return { ok: false, error: 'Adres e-mail musi zawierać dokładnie jeden znak @ i nazwę przed nim.' };
  }

  if (!isValidDomain(domain)) {
    return { ok: false, error: 'Domena adresu e-mail jest nieprawidłowa.' };
  }

  const alreadyMember = workspace.members.some((member) => member.email.toLowerCase() === email);

  if (alreadyMember) {
    return { ok: false, error: 'Ta osoba jest już członkiem przestrzeni roboczej.' };
  }

  if (DISPOSABLE_DOMAINS.includes(domain)) {
    return { ok: false, error: 'Adresy z tymczasowych skrzynek nie są akceptowane.' };
  }

  return { ok: true, email };
}

function isValidDomain(domain: string): boolean {
  const labels = domain.split('.');

  return labels.length >= 2 && labels.every((label) => label !== '');
}
