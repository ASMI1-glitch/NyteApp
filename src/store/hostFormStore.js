import uuid from "react-native-uuid"; // ✅ use react-native-uuid
import { create } from "zustand";

export const useHostForm = create((set, get) => ({
  // --- Party Details ---
  partyId: uuid.v4(), // unique party ID for each session
  title: "",
  description: "",
  date: "",
  startTime: "",
  endTime: "",
  dressCode: "",
  ageRestriction: "",

  // --- Host Details ---
  hostName: "",
  hostContact: "",

  // --- Venue Details ---
  venueName: "",
  venueAddress: "",
  googleMapLink: "",

  // --- Guest Details ---
  guests: [], // [{ id, name, phone, scanned }]

  // --- Generic field updater ---
  setField: (field, value) => set(() => ({ [field]: value })),

  // --- Reset Party ID (for new party creation) ---
  resetPartyId: () => set(() => ({ partyId: uuid.v4() })),

  // --- Add guest slots by count with empty name and phone ---
  setGuestsByCount: (count) => {
    const guestCount = Number(count);
    if (isNaN(guestCount) || guestCount <= 0) {
      alert("Please enter a positive number of guests.");
      return;
    }
    if (guestCount > 10) {
      alert("Free plan allows max 10 guests.");
      return;
    }

    const guestsArray = Array.from({ length: guestCount }, () => ({
      id: uuid.v4(),
      name: "",
      phone: "",
      scanned: false,
    }));

    set({ guests: guestsArray });
  },

  // --- Update guest details by id ---
  updateGuest: (id, field, value) =>
    set((state) => ({
      guests: state.guests.map((guest) =>
        guest.id === id ? { ...guest, [field]: value } : guest
      ),
    })),

  // --- Generate Digital Card payload (for QR) ---
  generateDigitalCard: () => {
    const { hostName, title, partyId } = get();
    if (!hostName || !title) return null;
    return {
      partyId,
      cardId: uuid.v4(),
      hostName,
      title,
      generatedAt: new Date().toISOString(),
    };
  },
}));
