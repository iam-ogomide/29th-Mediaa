// Testimonials shown in the card stack on the home page. Each review has its own colour palette.
export const REVIEWS = [
  {
    quote: "The most valuable aspect of working with 29th Media Agency is their proactive communication and their genuineness partnership. We never felt like just another client or distant.",
    name: "Alistair Finch", role: "Chief Operating Officer (COO)", initials: "AF"
  },
  {
    quote: "The team understood our vision from day one and turned it into something far better than we imagined. Communication was clear, thoughtful, and consistent.",
    name: "Sarah Mitchell", role: "Founder & CEO", initials: "SM"
  },
  {
    quote: "Working together felt less like hiring an agency and more like adding a genuinely invested team to our business. The results speak for themselves.",
    name: "Daniel Brooks", role: "Head of Marketing", initials: "DB"
  },
  {
    quote: "They brought structure, creativity, and real momentum to our project. Every step felt intentional, and we always knew what was happening next.",
    name: "Amara James", role: "Product Director", initials: "AJ"
  }
];

// card + backing-card colours, one entry per review
export const PALETTES = [
  { bg: '#ffffff', ink: '#090d0d', muted: '#85898b', avatar: 'linear-gradient(145deg,#b9c2c0,#596361)', avatarInk: '#fff', back: '#090d0d', middle: '#7967f5', front: '#f58523' },
  { bg: '#f58523', ink: '#140e0a', muted: '#5b422d', avatar: 'linear-gradient(145deg,#6b4424,#311e0e)', avatarInk: '#fff', back: '#7967f5', middle: '#090d0d', front: '#ffffff' },
  { bg: '#7967f5', ink: '#ffffff', muted: 'rgba(255,255,255,.76)', avatar: 'linear-gradient(145deg,#b7aaff,#4735c7)', avatarInk: '#fff', back: '#f58523', middle: '#ffffff', front: '#090d0d' },
  { bg: '#101515', ink: '#ffffff', muted: '#b3b9b8', avatar: 'linear-gradient(145deg,#d2d8d6,#66716f)', avatarInk: '#101515', back: '#ffffff', middle: '#f58523', front: '#7967f5' }
];
