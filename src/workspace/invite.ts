import type { InviteResult, Workspace } from './types';
import { validateInviteEmail } from './validation';

export function inviteMember(
  workspace: Workspace,
  inviterEmail: string,
  email: string,
): InviteResult {
  const inviter = workspace.members.find((member) => member.email === inviterEmail);

  if (!inviter || inviter.role !== 'owner') {
    return { ok: false, error: 'Tylko właściciel przestrzeni może wysyłać zaproszenia.' };
  }

  const validation = validateInviteEmail(email, workspace);

  if (!validation.ok) {
    return { ok: false, error: validation.error };
  }

  return {
    ok: true,
    invitation: { email: validation.email, workspaceId: workspace.id, invitedBy: inviter.email },
  };
}
