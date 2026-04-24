export const eventData = {
  id: "kaleido-2025",
  name: "KALEIDO",
  banner: "https://d1nlwfhz2j4vf.cloudfront.net/ee677a11-e7ee-464b-9006-1aceda130a03",
  details: "KALEIDO is an immersive electronic music experience featuring the best local and international DJs. Get ready for a night of house, techno, and ambient sounds in a stunning venue. Limited tickets available.",
  startAt: "2025-05-02T17:00:00+05:30",
  endAt: "2025-05-02T23:30:00+05:30",
  timezone: "Asia/Colombo",
  location: {
    name: "The Traveling Bruncher",
    city: "Colombo",
    province: "Western Province",
    latitude: 6.9195585,
    longitude: 79.8502515,
    placeId: "ChIJfXDG185Z4joRIqUmsTSVeMI",
  },
  type: "paid",
  tickets: [
    { id: "t1", name: "General Admission", price: 2500, isFree: false, isUnlimited: false, availability: 50 },
    { id: "t2", name: "VIP", price: 5000, isFree: false, isUnlimited: false, availability: 20 },
  ],
  questionsAndAnswers: [
    {
      question: "What type of music will be played at the event?",
      answer: "The DJ will be playing a mix of popular electronic, house, and party tracks to keep the energy high throughout the event.",
    },
    {
      question: "What time should I arrive?",
      answer: "Doors open at 5:00 PM. We recommend arriving early to avoid queues and make the most of the evening.",
    },
    {
      question: "Is there an age restriction for this event?",
      answer: "Yes, this event is strictly for guests aged 18 and above. Valid photo ID is required at the entrance.",
    },
    {
      question: "How do I enter the event after booking?",
      answer: "After booking, you will receive a QR code via email. Present this QR code at the entrance for a seamless check-in experience.",
    },
    {
      question: "Can I buy tickets at the door?",
      answer: "We strongly recommend booking online in advance as capacity is limited. Door tickets may be available subject to availability.",
    },
  ],
};

export const tenantData = {
  name: "AMPLYF",
  logo: "https://d1nlwfhz2j4vf.cloudfront.net/19a4d73f-e2d3-4715-b6e5-014a9d2aa132",
};

export const hostsData = [
  {
    id: "h1",
    firstName: "AMPLYF",
    email: "hello@amplyf.com",
    profileImage: "https://lh3.googleusercontent.com/a/ACg8ocJVnAJNzxqd868SQrqnJ7x_nH0L5cYUAvohiNanDlyW0Gv_mQ=s96-c",
    tiktokUrl: null,
    instagramUrl: null,
  },
];

export const attendeesData = {
  users: [
    {
      id: "u1",
      name: "Marque",
      profileImage: "https://lh3.googleusercontent.com/a/ACg8ocKOo4YhcMAWJIeDOwKzB2BPTpe9tcek5JyJrZjy37XQTreRNiTG=s96-c",
      isProfilePublic: true,
      ticketCount: 1,
    },
  ],
  totalTicketsCount: 1,
};
