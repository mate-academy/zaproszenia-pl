import { describe, expect, it } from 'vitest';
import type { Workspace } from './types';
import { validateInviteEmail } from './validation';

const workspace: Workspace = {
  id: 'ws-1',
  name: 'Zespół produktowy',
  members: [
    { email: 'owner@firma.pl', role: 'owner' },
    { email: 'anna@firma.pl', role: 'member' },
  ],
};

const DOMAIN_ERROR = 'Domena adresu e-mail jest nieprawidłowa.';
const AT_SIGN_ERROR = 'Adres e-mail musi zawierać dokładnie jeden znak @ i nazwę przed nim.';

function addressOfLength(length: number): string {
  const domain = '@firma.pl';

  return 'a'.repeat(length - domain.length) + domain;
}

describe('validateInviteEmail', () => {
  it('trims spaces at the start and the end', () => {
    expect(validateInviteEmail('  jan@firma.pl  ', workspace)).toEqual({ ok: true, email: 'jan@firma.pl' });
  });

  it('rejects an address that has only spaces', () => {
    expect(validateInviteEmail('   ', workspace)).toEqual({ ok: false, error: 'Podaj adres e-mail.' });
  });

  it('converts the address to lowercase', () => {
    expect(validateInviteEmail('  Anna.Nowak@Firma.PL ', workspace)).toEqual({
      ok: true,
      email: 'anna.nowak@firma.pl',
    });
  });

  it('accepts an address of 254 characters', () => {
    const email = addressOfLength(254);

    expect(validateInviteEmail(email, workspace)).toEqual({ ok: true, email });
  });

  it('rejects an address of 255 characters', () => {
    expect(validateInviteEmail(addressOfLength(255), workspace)).toEqual({
      ok: false,
      error: 'Adres e-mail może mieć najwyżej 254 znaki.',
    });
  });

  it.each(['janfirma.pl', 'jan@@firma.pl', 'jan@firma@pl.com', '@firma.pl'])(
    'rejects %s without exactly one @ and a name before it',
    (email) => {
      expect(validateInviteEmail(email, workspace)).toEqual({ ok: false, error: AT_SIGN_ERROR });
    },
  );

  it.each(['anna@firma', 'anna@.firma.pl', 'anna@firma.pl.', 'anna@firma..pl', 'anna@'])(
    'rejects the domain of %s',
    (email) => {
      expect(validateInviteEmail(email, workspace)).toEqual({ ok: false, error: DOMAIN_ERROR });
    },
  );

  it('rejects an existing member regardless of letter case', () => {
    expect(validateInviteEmail('ANNA@firma.pl', workspace)).toEqual({
      ok: false,
      error: 'Ta osoba jest już członkiem przestrzeni roboczej.',
    });
  });

  it('rejects a disposable mailbox domain', () => {
    expect(validateInviteEmail('anna@Mailinator.com', workspace)).toEqual({
      ok: false,
      error: 'Adresy z tymczasowych skrzynek nie są akceptowane.',
    });
  });

  it('accepts a subdomain of a disposable domain because the match is exact', () => {
    expect(validateInviteEmail('anna@mail.mailinator.com', workspace)).toEqual({
      ok: true,
      email: 'anna@mail.mailinator.com',
    });
  });
});
