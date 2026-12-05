// Placeholder store data: replace with the real address, hours and contact details.
export type Store = {
  id: string;
  name: string;
  city: string;
  address: string[];
  hours: string;
  phone: string;
  mapsQuery: string;
};

export const stores: Store[] = [
  {
    id: "kolkata",
    name: "Rafu Calcutta Studio",
    city: "Kolkata",
    address: ["Street address to be added", "Kolkata, West Bengal"],
    hours: "Mon–Sat, 11:00 am – 8:00 pm",
    phone: "+91 00000 00000",
    mapsQuery: "Kolkata, West Bengal",
  },
];
