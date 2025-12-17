import {
  ApniDukan,
  backend,
  creator,
  css,
  falverra,
  figma,
  freelance,
  git,
  html,
  javascript,
  macbookpro,
  mobile,
  mongodb,
  nodejs,
  reactjs,
  redux,
  sheryians,
  tailwind,
  threejs,
  tripguide,
  URL_Shortner,
  web
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "experience",
  },

  {
    id: "skills",
    title: "skills",
  },

  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full Stack JAVA Developer",
    icon: web,
  },
  {
    title: "JAVA Backend Developer",
    icon: backend,
  },
  {
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "Spring-boot",
    icon: creator,
  },
];

const technologies = [
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },

  {
    name: "Node JS",
    icon: nodejs,
  },

  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },

  {
    name: "Redux Toolkit",
    icon: redux,
  },

  {
    name: "MongoDB",
    icon: mongodb,
  },

  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
];

const experiences = [
  {
    title: "Java Full Stack Developnment",
    company_name: "Archer Infotech, Pune",
    icon: freelance, // Replace with any icon you like
    iconBg: "#0188E3",
    date: "Nov 2024 - Nov 2025",
    points: [
      "Developed scalable full-stack web applications using Java, Spring Boot, Servlets, JSP, JDBC, and MySQL.",
  "Built real-world projects like Online Feedback System and Employee Leave Manager to automate admin workflows.",
  "Implemented MVC architecture with Spring MVC and Hibernate ORM for modular backend design and optimized DB access.",
  "Designed responsive and secure UIs using HTML5, CSS3, JavaScript, Bootstrap, and beginner-level React.",
  "Created normalized MySQL schemas, complex SQL queries, and efficient CRUD operations.",
  "Deployed applications on Apache Tomcat and tested REST APIs using Postman.",
  "Applied session management, input validation, and exception handling for secure user interactions.",
  "Collaborated using Git and GitHub, participated in code reviews, and followed clean coding practices.",
    ],
  },
  {
    title: "Computer Engineering",
    company_name: "DR D Y Patil College Of Engineering & Innovation,Pune",
    icon: sheryians, // Or institute logo
    iconBg: "#ffff",
    date: "Aug 2021 - Oct 2025",
    points: [
      "Completed intensive training in Java Full Stack development with strong focus on backend fundamentals.",
      "Gained hands-on experience with Core Java, Spring Boot, Hibernate, JDBC, MySQL, and MVC architecture.",
      "Built multiple academic and practice projects including CRUD applications and authentication modules.",
      "Worked with frontend technologies such as HTML5, CSS3, JavaScript, Bootstrap, and basic React.",
      "Learned REST API development, database design, Git-based version control, and clean code practices."
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "MacBookPro-redesign",
    description:
      "A visually engaging website that showcases a redesigned MacBook Pro with smooth animations and a realistic 3D model, offering users an interactive and immersive way to explore the product’s look and features.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "three.js",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: macbookpro,
    source_code_link: "https://github.com/gitswastik08/macbook_landingpage",
    live_website_link: "https://macbookpro3d.netlify.app/",
  },

  {
    name: "E-Commerce Web-Application",
    description:
      "A sleek, modern ecommerce website with interactive 3D product displays, smooth animations, smart search, and a seamless checkout — delivering an engaging, fast, and personalized shopping experience.",
    tags: [
      {
        name: "Spring-boot",
        color: "blue-text-gradient",
      },
      {
        name: "React+Vite",
        color: "green-text-gradient",
      },
      {
        name: "Razorpay",
        color: "pink-text-gradient",
      },
    ],
    image: ApniDukan,
    source_code_link: "https://github.com/gitswastik08/macbook_landingpage",
    live_website_link: "https://macbookpro3d.netlify.app/",
  },
  {
    name: "URL Shortner Application",
    description:
      "Linklytics streamlines the process of URL shortening, making sharing links effortless and efficient. Linklytics allows you to generate concise, easy-to-share URLs in seconds. Simplify your sharing experience with Linklytics today.",
    tags: [
      {
        name: "JAVA Full Stack",
        color: "blue-text-gradient",
      },
      {
        name: "Spring-boot",
        color: "green-text-gradient",
      },
      {
        name: "React",
        color: "pink-text-gradient",
      },
    ],
    image: URL_Shortner,
    // github link ⬇️
    source_code_link: "https://github.com/Ompatil7026",
    // project link ⬇️
    live_website_link: "https://geturlshortwithompatil.netlify.app/",
  },
  {
    name: "Falverra Redesign",
    description:
      "A sleek and animated website redesign for Falverra, combining a clean layout with smooth transitions to deliver an engaging, modern browsing experience that highlights the brand’s visual identity and message.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "Spring",
        color: "pink-text-gradient",
      },
      {
        name: "postgres",
        color: "green-text-gradient",
      },
    ],
    image: falverra,
    source_code_link: "https://github.com/gitswastik08/falverra-redesign",
    live_website_link: "https://falverra-recode.netlify.app/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    // github link ⬇️
    source_code_link: "https://github.com/",
    // project link ⬇️
    live_website_link: "https://app.netlify.com/teams/gitswastik08/projects",
  },
];

export { experiences, projects, services, technologies, testimonials };

