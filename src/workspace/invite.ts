import { isEmail } from '../shared/email';
import type { InviteResult, Workspace } from './types';

export function inviteMember(
  workspace: Workspace,
  inviterEmail: string,
  email: string,
): InviteResult {
  const inviter = workspace.members.find((member) => member.email === inviterEmail);

  if (!inviter || inviter.role !== 'owner') {
    return { ok: false, error: 'Tylko właściciel przestrzeni może wysyłać zaproszenia.' };
  }

  if (!isEmail(email)) {
    return { ok: false, error: 'Nieprawidłowy adres e-mail.' };
  }

  const alreadyMember = workspace.members.some((member) => member.email === email);

  if (alreadyMember) {
    return { ok: false, error: 'Ta osoba jest już członkiem przestrzeni roboczej.' };
  }

  return {
    ok: true,
    invitation: { email, workspaceId: workspace.id, invitedBy: inviter.email },
  };
}
