export const portfolioData = {
  personalInfo: {
    name: "Purushotam Kumar Mahto",
    title: "Frontend Developer / Full Stack Developer / Student Developer",
    roles: ["Frontend Developer", "Full Stack Developer", "Student Developer"],
    college: "SVIET (Swami Vivekanand Institute of Engineering & Technology)",
    location: "Punjab, India",
    email: "priyansh09x@gmail.com",
    github: "https://github.com/priyanshmehta07x-hub",
    linkedin: "https://www.linkedin.com/in/purushotam-kumar-mahto-997950337/",
    resumeUrl: "#", // User can replace with actual resume PDF/link
    aboutText: "I am an undergraduate student at SVIET with a passion for web development and software engineering. I study Computer Science, with deep interest in crafting performant frontend user interfaces and exploring full-stack systems. Currently, I am strengthening my expertise in modern technologies like React, Tailwind CSS, and JavaScript. I enjoy building frontend-only utility tools and interactive applications. My career objective is to build clean, accessible, and user-centric web applications as a software engineer.",
  },
  skills: [
    {
      category: "Languages",
      items: [
        { name: "JavaScript", level: "Intermediate" },
        { name: "Python", level: "Basic" },
        { name: "Java", level: "Basic" },
        { name: "C++", level: "Intermediate" }
      ]
    },
    {
      category: "Frontend",
      items: [
        { name: "HTML", level: "Advanced" },
        { name: "CSS", level: "Advanced" },
        { name: "React", level: "Intermediate" },
        { name: "Tailwind CSS", level: "Intermediate" }
      ]
    },
    {
      category: "Tools",
      items: [
        { name: "Git", level: "Intermediate" },
        { name: "GitHub", level: "Intermediate" },
        { name: "VS Code", level: "Advanced" },
        { name: "Figma", level: "Basic" }
      ]
    }
  ],
  projects: [
    {
      id: 1,
      name: "Exact Size Image Compressor",
      description: "A fast client-side image compression tool. It allows users to compress PNG, JPG, and GIF images to a precise target file size (in KB or MB) and optionally resize them. Utilizes browser Canvas and Blob APIs for direct in-browser processing, ensuring zero server upload delay and absolute privacy.",
      tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "Canvas API"],
      github: "https://github.com/priyanshmehta07x-hub",
      liveDemo: "./photo-conpressor/index.html" // Serves the client-side tool directly from the repository
    }
  ],
  education: [
    {
      degree: "Undergraduate Student (BCA - Bachelor of Computer Applications)",
      college: "Swami Vivekanand Institute of Engineering & Technology (SVIET)",
      duration: "2023 - Present",
      description: "Focusing on core computer application concepts, databases, programming languages, and web technologies. Participating in developer communities and build activities."
    }
  ]
};
