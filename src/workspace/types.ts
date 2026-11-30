export type Role = 'owner' | 'member';

export interface Member {
  email: string;
  role: Role;
}

export interface Invitation {
  email: string;
  workspaceId: string;
  invitedBy: string;
}

export interface Workspace {
  id: string;
  name: string;
  members: Member[];
}

export type InviteResult =
  | { ok: true; invitation: Invitation }
  | { ok: false; error: string };
