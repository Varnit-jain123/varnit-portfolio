export interface PersonalInfo {
  name: string;
  tagline: string;
  profileImage: string;
  subtitle: string;
  education: string;
  socialLinks: {
    github: string;
    linkedin: string;
    leetcode: string;
    twitter: string;
    email: string;
    whatsapp: string;
    resume: string;
  };
  about: string[];
  technologies: string;
}

export interface ResumeItem {
  text: string;
  link: string;
  title: string;
}

export interface Project {
  title: string;
  img: string;
  description: string[];
  techStack: string[];
  link: string;
}

export interface Experience {
  companyName: string;
  position: string;
  techStack: string[];
  duration: string;
  workDone: string[];
}

export interface AchievementNote {
  id: string;
  title: string;
  preview: string;
  image: string;
  achievementTitle: string;
  content: string[];
  date: string;
  link?: string;
}

const personalInfo: PersonalInfo = {
  name: "Varnit Jain",
  tagline: "Software Engineer | Java & Backend Systems 🚀",
  profileImage: "/images/profilePic.jpg",
  subtitle: "Backend-Focused Software Engineer",
  education:
    "B.Tech. Information Technology, SGSITS Indore (2023 – 2027, CGPA: 7.70/10)",
  socialLinks: {
    github: "https://github.com/Varnit-jain123",
    linkedin: "https://www.linkedin.com/in/varnit-jain-09807a293/",
    leetcode: "https://leetcode.com/u/varnitjaintj/",
    twitter: "",
    email: "mailto:varnitjain1307@gmail.com",
    whatsapp: "https://wa.me/919301449539",
    resume: "/resume.pdf",
  },
  about: [
    "Backend-focused software engineer pursuing B.Tech. in Information Technology at Shri G. S. Institute of Technology & Science (SGSITS), Indore (2023 – 2027, CGPA: 7.70/10).",
    "Experienced in building custom Java web frameworks, reflection-based ORMs, and raw TCP socket architectures from scratch, alongside shipping production ERP modules and Spring Boot REST APIs.",
    "Smart India Hackathon 2025 National Finalist among 1,00,000+ teams, Oracle Certified Foundations Associate (Cloud & AI), and Lead Developer for SGSITS College Official Website and ABVP Indore Official Website.",
  ],
  technologies:
    "Java, C++, C, Python, SQL, JavaScript, HTML, CSS, Tailwind CSS, React.js, Node.js, Spring Boot, REST APIs, JDBC, Servlets, Apache Tomcat, Docker, AWS EC2, CI/CD Pipeline, Git, GitHub, Maven, Gradle, CMake, Postman, MySQL, Oracle Database, Linux",
};

const projects: Project[] = [
  {
    title: "VJ Framework Suite",
    img: "anyKode.png",
    description: [
      "Full-stack application built entirely using three custom-built bespoke frameworks from scratch: VJ MVC Framework, VJ WebRock, and VJ ORM.",
      "VJ MVC Framework (Frontend): React/Vue-style reactivity via HTML attributes including two-way binding (vjmvc-attribute), conditional rendering (vjmvc-if), and {{ var }} template injection.",
      "VJ WebRock (Backend): Annotation-driven routing (@Path, @GET, @POST), @AutoWired dependency injection, and dynamic JavaScript Proxy SDK (vj-webrock.js) generation.",
      "VJ ORM (Database): Reflection-based entity-to-table mapping with a fluent CRUD query API and MySQL integration via JDBC.",
    ],
    techStack: [
      "Java",
      "Servlets",
      "JDBC",
      "MySQL",
      "JavaScript",
      "Apache Tomcat",
      "REST APIs",
    ],
    link: "https://github.com/Varnit-jain123/VJ_Framework_suite",
  },
  {
    title: "Custom TCP Chat Architecture",
    img: "home-screen.png",
    description: [
      "Multi-threaded, cloud-hosted real-time Chat Application built from scratch in Java directly over raw TCP sockets.",
      "Custom Chunked Byte-Streaming Protocol (length# prefix + exact byte read) to prevent stream corruption and memory overflows on large messages.",
      "Dual-socket bi-directional pipeline: Port 5050 (PipeLine2Receive) and Port 4040 (PipeLine2Send) for full-duplex communication.",
      "Gson JSON serialization and wait()/notify() thread synchronization for 0% idle CPU usage, with a Swing desktop client deployed via Docker on AWS EC2.",
    ],
    techStack: [
      "Java",
      "TCP Sockets",
      "Multithreading",
      "Gson",
      "Swing",
      "Docker",
      "AWS EC2",
    ],
    link: "https://github.com/Varnit-jain123/Custom_TCP_ChatApp",
  },
  {
    title: "VidhutIDE (Patent Filed)",
    img: "pointerAid.jpeg",
    description: [
      "Core Team Member contributing to a patent-filed Integrated Development Environment / Online C Compiler powered by Node.js and GCC (gcc/g++).",
      "Focused on software architecture, code execution workflow, feature implementation, and overall system design.",
    ],
    techStack: ["Node.js", "GCC", "Java", "C++", "System Design"],
    link: "https://github.com/Varnit-jain123/CustomCompiler",
  },
  {
    title: "Bro HTTP Server",
    img: "placementPredictor.jpeg",
    description: [
      "Lightweight, multithreaded C++ web framework and HTTP server built from scratch to expose web server internals.",
      "Implements HTTP request parsing, raw socket communication, and multithreaded request handling (per-client threads) across Linux and Windows.",
    ],
    techStack: ["C++", "HTTP", "TCP Sockets", "Multithreading", "CMake"],
    link: "https://github.com/Varnit-jain123/Bro_Http_Server",
  },
  {
    title: "Java HR Automation System",
    img: "threeBricks.png",
    description: [
      "Desktop HR Management System built in Java following a decoupled multi-layered architecture: pl (Java Swing), bl (Business Logic), dl (Data Layer), dbdl (MySQL), and common.",
      "Supports Designation & Employee CRUD operations with real-time search, business validation, and PDF report export using iText7.",
    ],
    techStack: ["Java", "Java Swing", "MySQL", "JDBC", "iText7"],
    link: "https://github.com/Varnit-jain123/Java-HR-project",
  },
];

const experience: Experience[] = [
  {
    companyName: "NWAY Technologies Pvt. Ltd.",
    position: "Software Development Intern",
    techStack: ["Java", "ERP Modules", "SQL", "Process Automation"],
    duration: "May 2026 – Jun 2026 · Hybrid",
    workDone: [
      "Designed and enhanced ERP software modules powering day-to-day business operations at the Indore Head Office.",
      "Tested and debugged application modules end-to-end, resolving functional issues before release.",
      "Collaborated on feature delivery and code reviews, contributing to process-automation initiatives that streamlined internal workflows.",
    ],
  },
  {
    companyName: "BoltLabs",
    position: "Backend Developer Intern",
    techStack: ["Java", "Spring Boot", "REST APIs", "SQL"],
    duration: "Jun 2025 – Jul 2025 · Remote",
    workDone: [
      "Developed and maintained Java-based backend services using Spring Boot and RESTful APIs.",
      "Optimized API performance and database interactions, improving application scalability and response time.",
      "Participated in Agile sprint planning and code reviews, debugging backend issues to improve system stability.",
    ],
  },
];

const achievementNotes: AchievementNote[] = [
  {
    id: "achievement-1",
    title: "Smart India Hackathon 2025",
    preview:
      "National Finalist among 1,00,000+ teams with an AI-powered multilingual digital lending platform for NBCFDC.",
    image: "",
    achievementTitle: "Smart India Hackathon 2025 – National Finalist 🏆",
    content: [
      "Selected as a National Finalist among 1,00,000+ participating teams across India",
      "Worked in a 6-member team (Oct 2025 – Dec 2025) to build an AI-powered multilingual digital lending platform for NBCFDC",
      "Led frontend development, backend API design, and end-to-end system integration",
    ],
    date: "2025",
  },
  {
    id: "achievement-2",
    title: "Oracle Certified Foundations Associate",
    preview:
      "Oracle Certified Foundations Associate in Cloud & AI.",
    image: "",
    achievementTitle: "Oracle Certified Foundations Associate – Cloud & AI ☁️",
    content: [
      "Earned the Oracle Certified Foundations Associate certification in Cloud & AI",
      "Validated foundational knowledge of cloud infrastructure, AI services, and deployment architectures",
    ],
    date: "2025",
  },
  {
    id: "achievement-3",
    title: "NPTEL Python for Data Science",
    preview:
      "Elite Certification (76%) in NPTEL Python for Data Science.",
    image: "",
    achievementTitle: "NPTEL Python for Data Science – Elite (76%) 🐍",
    content: [
      "Awarded Elite Certification with a 76% score in NPTEL's Python for Data Science course",
      "Covered data structures, numerical computing, and applied data analysis workflows in Python",
    ],
    date: "2024",
  },
  {
    id: "achievement-4",
    title: "JEE Main 2023 & Academics",
    preview:
      "Secured AIR 43,848 among 11 lakh+ candidates in JEE Main 2023.",
    image: "",
    achievementTitle: "JEE Main 2023 – AIR 43,848 🎓",
    content: [
      "Secured All India Rank 43,848 among 11 lakh+ candidates in JEE Main 2023",
      "Pursuing B.Tech. in Information Technology at SGSITS, Indore (2023 – 2027) with 7.70 / 10 CGPA",
      "Class XII (CBSE): 85.80% at Shri Ram Centennial School, Indore | Class X (CBSE): 83.00% at Sacred Heart Co-ed School, Indore",
    ],
    date: "2023",
  },
];

export { personalInfo, projects, experience, achievementNotes };
