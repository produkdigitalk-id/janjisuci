export type ThemeId = "classic-elegant" | "minimal-modern" | "romantic-floral" | "luxury-gold";
export type InvitationStatus = "draft" | "published" | "archived";
export type RsvpStatus = "attending" | "not_attending" | "pending";
export type PlanId = "free" | "premium" | "business";

export interface Theme {
  id: ThemeId;
  name: string;
  description: string;
  premium: boolean;
  colors: { bg: string; surface: string; accent: string; text: string; muted: string };
  heroClass: string;
  headingClass: string;
}

export interface CoupleInfo {
  brideName: string;
  groomName: string;
  brideParents: string;
  groomParents: string;
  loveStory: string;
  coverImage: string;
}

export interface EventInfo {
  akadDate: string;
  akadTime: string;
  akadVenue: string;
  receptionDate: string;
  receptionTime: string;
  receptionVenue: string;
  mapsLink: string;
}

export interface GiftAccount {
  id: string;
  bankName?: string;
  accountNumber?: string;
  accountHolder?: string;
  walletName?: string;
  walletNumber?: string;
}

export interface Invitation {
  id: string;
  userId: string;
  title: string;
  slug: string;
  theme: ThemeId;
  accentColor: string;
  status: InvitationStatus;
  publishedAt: string | null;
  createdAt: string;
  views: number;
  couple: CoupleInfo;
  event: EventInfo;
  openingQuote: string;
  closingMessage: string;
  hashtag: string;
  livestreamLink: string;
  backgroundMusic: string;
  gallery: string[];
  rsvpEnabled: boolean;
  rsvpMaxGuests: number;
  rsvpDeadline: string;
  gifts: GiftAccount[];
}

export interface Rsvp {
  id: string;
  invitationId: string;
  name: string;
  whatsapp: string;
  guestCount: number;
  status: RsvpStatus;
  message: string;
  createdAt: string;
}

export interface GuestMessage {
  id: string;
  invitationId: string;
  name: string;
  message: string;
  hidden: boolean;
  createdAt: string;
}

export interface GiftConfirmation {
  id: string;
  invitationId: string;
  name: string;
  amount: number;
  method: string;
  note: string;
  createdAt: string;
}
