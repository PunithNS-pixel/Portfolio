import { Logo } from "@once-ui-system/core";

const person = {
  firstName: "Punith",
  lastName: "N S",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Java Developer | Backend Systems & Data Structures",

  email: "punithsuresh679@gmail.com",
  location: "Asia/Kolkata", // IANA time zone identifier for India
  languages: ["English", "Kannada"], // optional: Leave the array empty if you don't want to display languages
  avatar: "/images/image.png", // Add your profile photo here
};

const newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>
      I occasionally write about backend development, system design, and data structures.
    </>
  ),
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/PunithNS-pixel",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/punith-n-s-7115b9341",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Backend Systems & Data Structures</>,
  featured: {
    display: true,
    title: <>Featured Project <strong className="ml-4">HoloCrypt</strong></>,
    href: "/work/holocrypt",
  },
  subline: (
    <>
      I'm a backend-focused developer with hands-on experience in Java, Python, and full-stack web fundamentals.
      <br /> I focus on system design, data structures, and practical engineering solutions.
    </>
  ),
};

const about = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm a backend-focused developer with hands-on experience in Java, Python, and full-stack web fundamentals. My interests include backend architecture, system design, data structures, and applying machine learning to solve practical engineering problems. I'm passionate about building efficient, scalable systems.
      </>
    ),
  },
  work: {
    display: false,
    title: "Work Experience",
    experiences: [],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Siddaganga Institute of Technology",
        description: <>Bachelor of Engineering in Computer Science</>,
      },
      {
        name: "Self-Learning & Online Courses",
        description: <>Data Science, AI/ML, and Full-Stack Development</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical Skills",
    skills: [
      {
        title: "Programming Languages",
        description: <>Java (OOP, Collections, Memory Management), Python (Core, Data Analysis), JavaScript (ES6)</>,
        icons: ["java", "python", "javascript"],
        images: [],
      },
      {
        title: "Web Technologies",
        description: <>HTML5, CSS3, JavaScript fundamentals for building responsive and interactive web applications.</>,
        icons: ["html5", "css3"],
        images: [],
      },
      {
        title: "Backend Fundamentals",
        description: <>REST API Concepts, Backend architecture, server-side programming, and scalable application design.</>,
        icons: ["java"],
        images: [],
      },
      {
        title: "Databases",
        description: <>MongoDB & SQL (Basics), Database Management Systems, query optimization, and data modeling.</>,
        icons: ["mongodb", "mysql"],
        images: [],
      },
      {
        title: "Core CS Concepts",
        description: <>Data Structures & Algorithms, Object-Oriented Programming, Operating System Basics, DBMS fundamentals.</>,
        icons: ["java"],
        images: [],
      },
      {
        title: "Development Tools",
        description: <>Git & GitHub, VS Code, Linux / macOS, version control, and modern development workflows.</>,
        icons: ["git", "vscode"],
        images: [],
      },
    ],
  },
};

const blog = {
  path: "/blog",
  label: "Blog",
  title: "Learning & Development",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Backend and full-stack projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Project Gallery – ${person.name}`,
  description: `A collection of my projects, travels, and experiences by ${person.name}`,
  images: [
    {
      src: "/images/gallery/horizontal-1.JPG",
      alt: "Temple Architecture - Traditional Indian Heritage",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "Cultural Heritage and Sacred Architecture",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "Architectural Beauty and Spirituality",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "Heritage Sites and Cultural Landmarks",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-5.jpg",
      alt: "Sacred Temple Complex and Traditional Design",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.JPG",
      alt: "Majestic Temple Architecture",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.JPG",
      alt: "Sacred Spaces and Devotional Architecture",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
