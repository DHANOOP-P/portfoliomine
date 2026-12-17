import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  
  jobit,
  tripguide,
  threejs,
  dstore,
} from "../assets";
import {aachimma,Silverspoon,matchwell,Hoomenbeen,signe,liora,budgethomes} from "../assets/projectimg";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "skills",
    title: "Skills",
  },
];

const services: TService[] = [
  {
    title: "AI/ML Engineer",
    icon: web,
  },
  {
    title: "Full stack Software Developer",
    icon: mobile,
  },
  {
    title: "Backend node.js Developer",
    icon: backend,
  },
  {
    title: "App Developer",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
 
   {
    name: "React JS",
    icon: "reactjs.png",
  },
  {
    name: "TypeScript",
    icon: "typescript.png",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwind.png",
  },
  {
    name: "Redux Toolkit",
    icon: "redux.png",
  },
 
   {
    name: "JavaScript",
    icon: "javascript.png",
  },
   {
    name: "HTML 5",
    icon: "html.png",
  },
   {
    name: "Node JS",
    icon: "nodejs.png",
  },
  {
    name: "CSS 3",
    icon: "css.png",
  },
 
  {
    name: "MongoDB",
    icon: "mongodb.png",
  },
  
  {
    name: "figma",
    icon: "figma.png",
  },
    {
    name: "git",
    icon: "git.png",
  },
  {
    name: "docker",
    icon: "docker.png",
  },
];

const experiences: TExperience[] = [
  {
    title: "AI/ML Intern",
    companyName: "Logipromptpro Academy",
    icon: creator,
    iconBg: "#383E56",
    date: "October 2026 - current",
    points: [
      "Worked with Python and machine learning libraries to perform data analysis, preprocessing, and model development.",
     "Collected, cleaned, and transformed datasets, handling missing values and preparing data for machine learning algorithms",
     "Performed Exploratory Data Analysis (EDA) to identify data patterns, trends, correlations, and meaningful insights",
     " Implemented and experimented with supervised machine learning algorithms, including classification and regression models.",
     "Evaluated model performance using appropriate evaluation metrics and explored techniques to improve prediction accuracy.",
     "Applied feature selection, data preprocessing, and hyperparameter tuning techniques to optimize machine learning model performance.",
    ],
  },
  {
    title: "Software Developer",
    companyName: "Turn 360 Brand Builders",
    icon: creator,
    iconBg: "#383E56",
    date: "July 2026 - December 2026",
    points: [
      "  Developed responsive and interactive web applications using React.js, Next.js, Tailwind CSS, JavaScript, and reusable UI components",
       " Built full-stack applications using the MERN stack, developing React.js frontends, Express.js REST APIs, and MongoDB database integrations.",
       "Developed and maintained RESTful APIs using Node.js and Express.js, implementing CRUD operations, authentication, and seamless frontend-backend integration.",
       " Designed and developed cross-platform mobile applications using React Native with API integration and responsive user interfaces.",
       "Worked with MySQL for relational database design, queries, data management, and backend application integration; familiar with WordPress for website development and content management.",
       "Participated in debugging, testing, performance optimization, and responsive design improvements to enhance user experience.",
      "Collaborated with team members using Git and GitHub for version control, feature development, code reviews, and project management in an Agile environment."
    ],
  },
  {
    title: "Jnr Mernstack Developer",
    companyName: "DRUV 360",
    icon: creator,
    iconBg: "#383E56",
    date: "October 2025 - June 2026",
    points: [
      " Developed and maintained scalable full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
    "Designed responsive and mobile-friendly user interfaces using React.js, Tailwind CSS, and reusable UI components.",
   "Built and integrated RESTful APIs for frontend and backend communication.",
    "Optimized API calls and improved application performance, reducing loading time and enhancing user experience.",
    "Collaborated with cross-functional teams to develop frontend and backend features in an agile development environment.",
   " Worked on authentication systems, database operations, API integration, and application debugging.",
   "Used Git and GitHub for version control, code management, and team collaboration"
    ],
  },
  {
    title: "FullStack web Developer Intern",
    companyName: "Techmaghi",
    icon: creator,
    iconBg: "#E6DEDD",
    date: "April 2024 - January 2025",
    points: [
      " Gained hands-on experience in frontend and backend development methodologies during internship training.",
      " Developed and maintained full-stack web applications using React.js, SQL, .NET, and Tailwind CSS.",
      " Built dynamic, responsive, and user-friendly web interfaces using modern frontend technologies.",
      " Implemented backend functionalities, database integration, and API connectivity for web applications.",
      " Collaborated on developing scalable application features and improving overall user experience.",
      " Used Git and GitHub for version control and project collaboration"
    ],
  },
  {
    title: "freelance Web Developer",
    companyName: "",
    icon: creator,
    iconBg: "#383E56",
    date: "May 2026 - current",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },

];

const testimonials: TTestimonial[] = [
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

const projects: TProject[] = [
  {
    name: "AachiammaFoods",
    description:
      "Web-based e-commerce platform that allows users to search, order and pay from the shop by online, providing a convenient and efficient solution for buying favourite products through your mobile.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: aachimma,
    sourceCodeLink: "https://github.com/DHANOOP-P/e--commerce-d-store",
    sourceLink:"https://aachiammafoods.com/"
  },
  {
    name: "silverSpoon",
    description:
      "Web-based e-commerce platform that allows users to search, order and pay from the shop by online, providing a convenient and efficient solution for buying favourite products through your mobile.",
    tags: [
      {
        name: "ReactJS",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: Silverspoon,
    sourceCodeLink: "https://github.com/DHANOOP-P/e--commerce-d-store",
    sourceLink:"https://silverspoon.cafe/"
  },
  {
    name: "Matchwell Furniture",
    description:
      "Web-based e-commerce platform that allows users to search, order and pay from the shop by online, providing a convenient and efficient solution for buying favourite products through your mobile.",
    tags: [
      {
        name: "NextJS",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: matchwell,
    sourceCodeLink: "https://github.com/getturn360/MatchwellNew.git",
    sourceLink:"https://matchwellfurniture.in/"
  },
  {
    name: "Budget Homes",
    description:
      "Developed a full-stack real estate platform that enables clients to explore available properties and express their interest through contact inquiries. Implemented a secure admin panel with property management functionality",
    tags: [
      {
        name: "NextJS",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: budgethomes,
    sourceCodeLink: "https://github.com/DHANOOP-P/DreamHome.git",
    sourceLink:"https://www.budgethomes.online/"
  },
  {
    name: "Signe silks",
    description:
      "Web-based ladies western attiere e-commerce platform that allows users to search, order and pay from the shop by online, providing a convenient and efficient solution for buying favourite products through your mobile.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: signe,
    sourceCodeLink: "https://github.com/DHANOOP-P/e--commerce-d-store",
    sourceLink:"https://signe-frontend-ochre.vercel.app/"
  },

  {
    name: "Hoomenbeen",
    description:
      "Web-based e-commerce platform that allows users to search, order and pay from the shop by online, providing a convenient and efficient solution for buying favourite products through your mobile.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: Hoomenbeen,
    sourceCodeLink: "https://github.com/DHANOOP-P/e--commerce-d-store",
    sourceLink:"https://hoomenbeen.vercel.app/"
  },
  {
    name: "Liora",
    description:
      "Web-based e-commerce platform that allows users to search, order and pay from the shop by online, providing a convenient and efficient solution for buying favourite products through your mobile.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: liora,
    sourceCodeLink: "https://github.com/DHANOOP-P/e--commerce-d-store",
    sourceLink:"https://hoomenbeen.vercel.app/"
  },
  
  {
    name: "D-store",
    description:
      "Web-based e-commerce dropshipping platform platform that allows users to search, order and pay from the shop by online, providing a convenient and efficient solution for buying favourite products through your mobile.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: dstore,
    sourceCodeLink: "https://github.com/DHANOOP-P/e--commerce-d-store",
    sourceLink:"https://d-store.vercel.app/"
  },
  {
    name: "Gameplan",
    description:
      "Web application that enables users to turf booking ,coach consultation,tournament scheduling , can host view nearby tournaments ,can book a coaches consultation and training ,can book nearby tufs  .",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/DHANOOP-P/gameplan",
  },
  {
    name: "Pragati",
    description:
      "official web page handling proshow bookings,event registration,workshop slot booking related to pragati-the biggest fest hosted by Government Engineering College Wayanad ",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/DHANOOP-P/Pragati.git",
    sourceLink:"https://pragati-ten-azure.vercel.app/"
  },
  
  {
    name: "PragatiApp",
    description:
      "official Androidapplication handling event registration to pragati-the biggest fest hosted by Government Engineering College Wayanad ",
    tags: [
      {
        name: "reactNative",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/DHANOOP-P/PragatiApp.git",
  },
];

export { services, technologies, experiences, testimonials, projects };
