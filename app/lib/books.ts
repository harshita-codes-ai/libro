export type Book = {
  id: number;
  title: string;
  hinglishTitle: string;
  author: string;
  image: string;
  category: "Hinglish";
  summary: string;
};

export const BOOKS: Book[] = [
  {
    id: 1,
    title: "Atomic Habits",
    hinglishTitle: "Anmol Aadatein",
    author: "James Clear",
    image: "/file.svg",
    category: "Hinglish",
    summary:
      "Chhoti aur lagataar aadatein kaise zindagi ko bada badal deti hain, is book mein practical tareeke ke saath samjhaya gaya hai.",
  },
  {
    id: 2,
    title: "Deep Work",
    hinglishTitle: "Gehra Kaam",
    author: "Cal Newport",
    image: "/window.svg",
    category: "Hinglish",
    summary:
      "Distraction bhari duniya mein focused rehkar high-value kaam kaise kiya jaye, iske liye clear framework diya gaya hai.",
  },
  {
    id: 3,
    title: "Ikigai",
    hinglishTitle: "Jeene ka Maksad",
    author: "Hector Garcia",
    image: "/globe.svg",
    category: "Hinglish",
    summary:
      "Long, healthy aur meaningful life ke liye purpose, routine aur joy ka balance kaise banayein, ye is kitab ka core hai.",
  },
  {
    id: 4,
    title: "The Psychology of Money",
    hinglishTitle: "Paise ki Soch",
    author: "Morgan Housel",
    image: "/file.svg",
    category: "Hinglish",
    summary:
      "Wealth banane mein math se zyada behavior ka role hota hai; paise ke decisions ko simple stories ke through samjhaya gaya hai.",
  },
];
