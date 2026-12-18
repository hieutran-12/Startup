import type { PublicInvitationDTO } from './InvitationView';
export type Gate = { question: string };
export const isGate = (value: PublicInvitationDTO | Gate): value is Gate => 'question' in value;
