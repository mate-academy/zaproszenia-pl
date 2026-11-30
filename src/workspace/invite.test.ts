import { describe, expect, it } from 'vitest';
import { inviteMember } from './invite';
import type { Workspace } from './types';

const workspace: Workspace = {
  id: 'ws-1',
  name: 'Zespół produktowy',
  members: [
    { email: 'owner@firma.pl', role: 'owner' },
    { email: 'anna@firma.pl', role: 'member' },
  ],
};

describe('inviteMember', () => {
  it('creates an invitation when the owner invites a new address', () => {
    const result = inviteMember(workspace, 'owner@firma.pl', 'nowa.osoba@firma.pl');

    expect(result).toEqual({
      ok: true,
      invitation: { email: 'nowa.osoba@firma.pl', workspaceId: 'ws-1', invitedBy: 'owner@firma.pl' },
    });
  });

  it('rejects an invitation from a member who is not the owner', () => {
    const result = inviteMember(workspace, 'anna@firma.pl', 'nowa.osoba@firma.pl');

    expect(result).toEqual({ ok: false, error: 'Tylko właściciel przestrzeni może wysyłać zaproszenia.' });
  });

  it('rejects an address that is already a member', () => {
    const result = inviteMember(workspace, 'owner@firma.pl', 'anna@firma.pl');

    expect(result).toEqual({ ok: false, error: 'Ta osoba jest już członkiem przestrzeni roboczej.' });
  });
});
