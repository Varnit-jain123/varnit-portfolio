export interface RedesignProject {
  title: string;
  blurb: string;
  stack: string[];
  link?: string;
  live?: string;
}

export const redesignProjects: RedesignProject[] = [
  {
    title: "VJ Framework Suite",
    blurb:
      "Custom Java web framework ecosystem (VJ WebRock, VJ ORM Rock, VJ MVC Framework) built on Servlets, JDBC, and Apache Tomcat. Features reflection-based IoC dependency injection, RESTful routing, automatic entity-to-table ORM with fluent CRUD queries, and reactive JS two-way data binding.",
    stack: [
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
    blurb:
      "Real-time multi-user client-server chat system over raw TCP sockets in Java with dual-channel multithreading. Uses a length-prefixed Gson JSON protocol, wait()/notify() synchronization to eliminate busy-waiting, a Swing desktop client, and Docker + AWS EC2 deployment.",
    stack: [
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
    title: "SGSITS College Official Website",
    blurb:
      "Development and team coordination for the official website of Shri G. S. Institute of Technology & Science (SGSITS), Indore (Apr 2026 – Ongoing).",
    stack: ["React.js", "Node.js", "Tailwind CSS"],
    live: "https://www.sgsits.ac.in/",
  },
  {
    title: "ABVP Indore Official Website",
    blurb:
      "Led end-to-end development of the ABVP Indore official website (Jun 2026 – Jul 2026), including paid domain procurement, hosting setup, launch operations, and ongoing platform maintenance.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Hosting"],
    live: "https://www.abvpindore.org/",
  },
  {
    title: "VidhutIDE (Patent Filed)",
    blurb:
      "Core Team Member contributing to the software architecture, feature implementation, and system design of a patent-filed Integrated Development Environment (Jul 2025 – Dec 2025).",
    stack: ["Java", "C++", "System Design", "Software Architecture"],
    link: "https://github.com/Varnit-jain123/CustomCompiler",
  },
  {
    title: "Bro HTTP Server",
    blurb:
      "Lightweight, multithreaded C++ web framework and HTTP server built from scratch to handle concurrent client connections, HTTP request parsing, and socket communication across Linux and Windows.",
    stack: ["C++", "HTTP", "TCP Sockets", "Multithreading", "CMake"],
    link: "https://github.com/Varnit-jain123/Bro_Http_Server",
  },
  {
    title: "Java HR Automation System",
    blurb:
      "Desktop HR Management System built in Java with a decoupled multi-layered architecture (Swing UI, Business Logic, Data Layer, MySQL DBDL) supporting Designation & Employee CRUD and PDF export via iText7.",
    stack: ["Java", "Java Swing", "MySQL", "JDBC", "iText7"],
    link: "https://github.com/Varnit-jain123/Java-HR-project",
  },
];

export const redesignHighlights: string[] = [
  "Smart India Hackathon 2025 – National Finalist among 1,00,000+ teams",
  "Oracle Certified Foundations Associate – Cloud & AI",
  "NPTEL Python for Data Science – Elite Certification (76%)",
  "JEE Main 2023 – AIR 43,848 among 11 lakh+ candidates",
];

export interface SkillCategory {
  label: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    label: "Languages",
    items: ["Java", "C++", "C", "Python", "SQL", "JavaScript"],
  },
  {
    label: "Web & Backend",
    items: ["HTML", "CSS", "Tailwind CSS", "React.js", "Node.js", "Spring Boot", "REST APIs", "JDBC"],
  },
  {
    label: "Tools & Cloud",
    items: ["Git", "GitHub", "Docker", "CI/CD Pipeline", "Apache Tomcat", "AWS EC2", "Maven", "Gradle", "CMake", "Postman"],
  },
  {
    label: "Databases",
    items: ["MySQL", "Oracle Database"],
  },
];
