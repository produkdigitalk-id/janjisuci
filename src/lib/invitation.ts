import type { Invitation } from "./types";

/** Undangan kosong untuk builder (Create Invitation). */
export const blankInvitation = (): Invitation => ({
  id: `new-${Date.now()}`,
  userId: "",
  title: "",
  slug: "",
  theme: "classic-elegant",
  accentColor: "#b08d57",
  status: "draft",
  publishedAt: null,
  createdAt: new Date().toISOString(),
  views: 0,
  couple: { brideName: "", groomName: "", brideParents: "", groomParents: "", loveStory: "", coverImage: "" },
  event: {
    akadDate: "", akadTime: "", akadVenue: "",
    receptionDate: "", receptionTime: "", receptionVenue: "", mapsLink: "",
  },
  openingQuote: "", closingMessage: "", hashtag: "", livestreamLink: "", backgroundMusic: "",
  gallery: [], rsvpEnabled: true, rsvpMaxGuests: 2, rsvpDeadline: "", gifts: [],
});
