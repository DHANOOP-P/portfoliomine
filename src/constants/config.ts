type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
     education: Required<TSection>;
     skills: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "DHANOOP P ",
    fullName: "DHANOOP P",
    email: "  dhanoopp6@mail.com",
  },
  hero: {
    name: "Dhanoop P",
    p: [" AI/ML and Full Stack Engineer"],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I’m a passionate Full Stack Developer with hands-on experience in building scalable, responsive, and user-friendly web applications using the MERN stack,NextJS including React.js,React Native, Node.js, Express.js, MongoDB,MySQL and PostgreSQL. I specialize in developing end-to-end web solutions, RESTful APIs, secure authentication systems, database management, and third-party integrations.

Alongside full stack development, I have developed practical knowledge of Artificial Intelligence and Machine Learning, including Python, data preprocessing, exploratory data analysis, Pandas, NumPy, Scikit-learn, and machine learning model development and evaluation. I’m interested in exploring how AI/ML capabilities can be integrated into modern software applications to build smarter, more efficient solutions.

With a strong foundation in software engineering, problem-solving, and continuous learning, I enjoy working across both web development and AI-driven technologies to transform ideas into impactful digital products.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Testimonials.",
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `Following projects showcases my skills and experience through
    real-world examples of my work. Each project is briefly described with
    links to code repositories and live demos in it. It reflects my
    ability to solve complex problems, work with different technologies,
    and manage projects effectively.`,
    },
    education: {
  p: "Where I studied",
  h2: "Education.",
  content: `Following projects showcases my skills and experience through
    real-world examples of my work. Each project is briefly described with
    links to code repositories and live demos in it. It reflects my
    ability to solve complex problems, work with different technologies,
    and manage projects effectively.`,
},
skills: {
  p: "What I work with",
  h2: "Technical Skills.",
    content: `Following projects showcases my skills and experience through
    real-world examples of my work. Each project is briefly described with
    links to code repositories and live demos in it. It reflects my
    ability to solve complex problems, work with different technologies,
    and manage projects effectively.`,
},
  },
};
