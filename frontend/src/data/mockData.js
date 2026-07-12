export const featuredRooms = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    location: "Koramangala, Bengaluru",
    rent: "₹18,000/month",
    roomType: "1BHK Private Room",
    compatibilityScore: 92,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    location: "Hitech City, Hyderabad",
    rent: "₹14,500/month",
    roomType: "Shared Room",
    compatibilityScore: 88,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    location: "Powai, Mumbai",
    rent: "₹22,000/month",
    roomType: "Studio Room",
    compatibilityScore: 95,
  },
];

export const tenantStats = [
  { label: "Saved Listings", value: 12 },
  { label: "Matches", value: 8 },
  { label: "Messages", value: 5 },
];

export const ownerStats = [
  { label: "My Listings", value: 6 },
  { label: "Interested Tenants", value: 18 },
  { label: "Active Chats", value: 9 },
];

export const adminStats = [
  { label: "Users", value: 1245 },
  { label: "Listings", value: 386 },
  { label: "Platform Activity", value: "92%" },
];

export const conversations = [
  { name: "Aarav", preview: "Is the room available from next month?", active: true },
  { name: "Priya", preview: "Can I schedule a visit this weekend?", active: false },
  { name: "Sameer", preview: "Shared room looks great, sending details.", active: false },
];

export const messages = [
  { sender: "other", text: "Hi, is the room still available?" },
  { sender: "me", text: "Yes, it is available from next week." },
  { sender: "other", text: "Great, can I book a visit for Saturday?" },
];

export const recentActivity = [
  "Saved a listing in Koramangala",
  "Updated profile preferences",
  "Messaged the owner of a room in Powai",
];

export const roomDetails = {
  id: 1,
  image:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
  title: "Modern 1BHK near startup district",
  location: "Koramangala, Bengaluru",
  rent: "₹18,000/month",
  roomType: "Private Room",
  furnishing: "Fully Furnished",
  availableDate: "15 Aug 2026",
  owner: {
    name: "Rahul Verma",
    phone: "+91 98765 43210",
    responseTime: "Usually replies in 2 hours",
  },
  compatibilityScore: 92,
  explanation:
    "This room is a strong match because it fits your budget, preferred location, and quiet lifestyle preferences.",
};