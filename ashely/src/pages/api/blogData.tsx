export interface Blog {
  id: number;
  category: string;
  date: string;
  title: string;
  summary: string;
  imageUrl: string;
 
}

export const blogs: Blog[] = [
  // TECHNOLOGY (5 posts)
  {
    id: 1,
    category: "TECHNOLOGY",
    date: "MAY 25, 2023",
    title: "How to Create a Brand Guide ",
    summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui sed mi tincidunt maximus",
    imageUrl: "/images/blog_one.jpg",
  },
  {
    id: 2,
    category: "TECHNOLOGY",
    date: "JUN 02, 2023",
    title: "AI Trends Shaping the Future",
    summary: "Artificial intelligence is transforming industries, from healthcare to finance",
    imageUrl: "/images/blog_one.jpg",
  },
  {
    id: 3,
    category: "TECHNOLOGY",
    date: "JUL 15, 2023",
    title: "The Rise of Quantum Computing",
    summary: "Quantum computing promises exponential growth in computational power",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 4,
    category: "TECHNOLOGY",
    date: "AUG 10, 2023",
    title: "How to Never Reach Creative Burnout",
    summary: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 5,
    category: "TECHNOLOGY",
    date: "SEP 05, 2023",
    title: "Cybersecurity in the Digital Age",
    summary: "With rising cyber threats, security is now more crucial than ever",
imageUrl: "/images/blog_one.jpg",  },

  // DESIGN (5 posts)
  {
    id: 6,
    category: "DESIGN",
    date: "MAY 25, 2023",
    title: "Color Psychology in Art and Design",
    summary: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 7,
    category: "DESIGN",
    date: "JUN 12, 2023",
    title: "Minimalism in Modern UI",
    summary: "Design trends are leaning towards clean, minimalist user interfaces",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 8,
    category: "DESIGN",
    date: "JUL 20, 2023",
    title: "Typography that Works",
    summary: "Fonts set the tone of your design. Learn how to pick the right typefaces",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 9,
    category: "DESIGN",
    date: "AUG 18, 2023",
    title: "UI vs UX – What’s the Difference?",
    summary: "User Interface and User Experience are different but equally important",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 10,
    category: "DESIGN",
    date: "SEP 30, 2023",
    title: "Design Systems 101",
    summary: "Why every company should invest in a design system for consistency",
imageUrl: "/images/blog_one.jpg",  },

  // ART (5 posts)
  {
    id: 11,
    category: "ART",
    date: "MAY 25, 2023",
    title: "How to Design a Repeating Pattern",
    summary: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 12,
    category: "ART",
    date: "JUN 07, 2023",
    title: "The Evolution of Abstract Art",
    summary: "Abstract art has changed drastically over the past century",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 13,
    category: "ART",
    date: "JUL 14, 2023",
    title: "The Art of Storytelling through Painting",
    summary: "Paintings often tell deeper stories than words can convey",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 14,
    category: "ART",
    date: "AUG 22, 2023",
    title: "Digital Art Tools for Beginners",
    summary: "From Procreate to Photoshop, here are the best tools to start digital art",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 15,
    category: "ART",
    date: "SEP 12, 2023",
    title: "Exploring Street Art Culture",
    summary: "Street art has evolved into a globally recognized art form",
imageUrl: "/images/blog_one.jpg",  },

  // CODE (5 posts)
  {
    id: 16,
    category: "CODE",
    date: "OCT 01, 2023",
    title: "Getting Started with React",
    summary: "A beginner-friendly guide to building your first React app",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 17,
    category: "CODE",
    date: "OCT 05, 2023",
    title: "Understanding TypeScript Basics",
    summary: "Learn the core concepts of TypeScript and why it's better than plain JS",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 18,
    category: "CODE",
    date: "OCT 12, 2023",
    title: "Node.js for Backend Development",
    summary: "Why Node.js is the go-to backend for modern web applications",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 19,
    category: "CODE",
    date: "OCT 18, 2023",
    title: "Next.js – The Future of React Apps",
    summary: "Next.js brings SSR, SSG, and great DX to React developers",
imageUrl: "/images/blog_one.jpg",  },
  {
    id: 20,
    category: "CODE",
    date: "OCT 25, 2023",
    title: "Mastering Git and GitHub",
    summary: "Version control is the backbone of modern software development",
imageUrl: "/images/blog_one.jpg",  },
];
