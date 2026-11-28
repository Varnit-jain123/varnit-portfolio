import React from "react";
import Achievement from "./components/NoteComponents/Achievement";
import { achievementNotes } from "./data";

export interface Note {
  id: string;
  title: string;
  date?: string;
  preview: string;
  content: React.ReactNode;
  image?: string;
}

export interface NotesData {
  [section: string]: Note[];
}

export const notesData: NotesData = {
  Dev: [
    {
      id: "dev-1",
      title: "VJ Framework Suite: Custom Java Ecosystem",
      preview:
        "Ground-up Java web framework, reflection ORM, and reactive frontend library built on Servlets, JDBC, and Tomcat.",
      content: (
        <div
          style={{
            padding: "20px",
            fontFamily: "SF Pro Display, -apple-system, sans-serif",
            lineHeight: "1.6",
          }}
        >
          <h3 style={{ color: "#fff", marginBottom: "16px" }}>
            ⚙️ VJ Framework Suite — Architecture & Engineering
          </h3>
          <div
            style={{
              background: "#1a1a1a",
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #333",
              marginBottom: "16px",
            }}
          >
            <h4
              style={{
                color: "#007aff",
                fontSize: "18px",
                marginBottom: "12px",
              }}
            >
              Core Modules
            </h4>
            <ul style={{ color: "#cbd5e1", listStyle: "none", padding: 0 }}>
              <li style={{ padding: "8px 0", borderBottom: "1px solid #333" }}>
                <span style={{ color: "#34c759", fontWeight: "600" }}>
                  🧩 VJ WebRock (IoC & Routing):
                </span>{" "}
                Annotation-driven backend using Java Reflection for dependency injection, RESTful routing, lifecycle hooks, and auto-generated JS proxies.
              </li>
              <li style={{ padding: "8px 0", borderBottom: "1px solid #333" }}>
                <span style={{ color: "#34c759", fontWeight: "600" }}>
                  🗄️ VJ ORM Rock:
                </span>{" "}
                Reflection-based ORM with automatic entity-to-table mapping, fluent CRUD query API, and MySQL integration via JDBC.
              </li>
              <li style={{ padding: "8px 0" }}>
                <span style={{ color: "#34c759", fontWeight: "600" }}>
                  ⚡ Reactive Frontend Layer:
                </span>{" "}
                Lightweight JavaScript library with live two-way data binding synced to backend REST endpoints.
              </li>
            </ul>
          </div>
          <div
            style={{
              background: "rgba(0, 122, 255, 0.1)",
              padding: "16px",
              borderRadius: "8px",
              borderLeft: "4px solid #007aff",
            }}
          >
            <p style={{ color: "#cbd5e1", margin: 0, fontSize: "14px" }}>
              <strong style={{ color: "#007aff" }}>Tech Stack:</strong> Java, Servlets, JDBC, MySQL, JavaScript, Reflection, Apache Tomcat, REST APIs
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "dev-2",
      title: "Custom TCP Chat Architecture",
      preview:
        "Distributed real-time messaging system over raw TCP sockets with custom length-prefixed Gson protocol and AWS EC2 deployment.",
      content: (
        <div
          style={{
            padding: "20px",
            fontFamily: "SF Pro Display, -apple-system, sans-serif",
            lineHeight: "1.6",
          }}
        >
          <h3 style={{ color: "#fff", marginBottom: "16px" }}>
            🌐 Custom TCP Chat Architecture — System Design
          </h3>
          <div
            style={{
              background: "#1a1a1a",
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #333",
              marginBottom: "16px",
            }}
          >
            <h4
              style={{
                color: "#007aff",
                fontSize: "18px",
                marginBottom: "12px",
              }}
            >
              System Highlights
            </h4>
            <ul style={{ color: "#cbd5e1", listStyle: "none", padding: 0 }}>
              <li style={{ padding: "8px 0", borderBottom: "1px solid #333" }}>
                <span style={{ color: "#ff9500", fontWeight: "600" }}>
                  🔌 Raw TCP Dual-Channel:
                </span>{" "}
                Concurrent multi-user connections over raw TCP sockets and multithreading.
              </li>
              <li style={{ padding: "8px 0", borderBottom: "1px solid #333" }}>
                <span style={{ color: "#ff9500", fontWeight: "600" }}>
                  📦 Length-Prefixed Protocol:
                </span>{" "}
                JSON-serialized (Gson) framing for reliable transfer of text and large files without stream corruption.
              </li>
              <li style={{ padding: "8px 0", borderBottom: "1px solid #333" }}>
                <span style={{ color: "#ff9500", fontWeight: "600" }}>
                  ⏱️ Thread Synchronization:
                </span>{" "}
                Replaced busy-waiting with wait()/notify() to minimize idle server CPU usage.
              </li>
              <li style={{ padding: "8px 0" }}>
                <span style={{ color: "#ff9500", fontWeight: "600" }}>
                  ☁️ Cloud Deployment:
                </span>{" "}
                Swing desktop client paired with a Dockerized server deployed on AWS EC2.
              </li>
            </ul>
          </div>
          <div
            style={{
              background: "rgba(255, 149, 0, 0.1)",
              padding: "16px",
              borderRadius: "8px",
              borderLeft: "4px solid #ff9500",
            }}
          >
            <p style={{ color: "#cbd5e1", margin: 0, fontSize: "14px" }}>
              <strong style={{ color: "#ff9500" }}>Tech Stack:</strong> Java, TCP Sockets, Multithreading, Gson, Swing, Docker, AWS EC2
            </p>
          </div>
        </div>
      ),
    },
  ],
  Coursework: [
    {
      id: "course-1",
      title: "Core CS & Technical Skills",
      preview:
        "Core computer science coursework, programming languages, databases, and extracurricular programs.",
      content: (
        <div
          style={{
            padding: "20px",
            fontFamily: "SF Pro Display, -apple-system, sans-serif",
            lineHeight: "1.6",
          }}
        >
          <h3 style={{ color: "#fff", marginBottom: "16px" }}>
            📚 Courses & Technical Foundation
          </h3>
          <div
            style={{
              background: "#1a1a1a",
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #333",
              marginBottom: "16px",
            }}
          >
            <h4
              style={{
                color: "#007aff",
                fontSize: "18px",
                marginBottom: "12px",
              }}
            >
              Core Courses (SGSITS, Indore)
            </h4>
            <p style={{ color: "#cbd5e1", margin: 0 }}>
              Computer Networks · Operating Systems · Database Management System ·
              Data Structure and Algorithm · Software Engineering · Design and
              Analysis of Algorithm · Cloud Computing · Machine Learning
            </p>
          </div>
          <div
            style={{
              background: "#1a1a1a",
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #333",
            }}
          >
            <h4
              style={{
                color: "#34c759",
                fontSize: "18px",
                marginBottom: "12px",
              }}
            >
              Workshops & Programs
            </h4>
            <ul style={{ color: "#cbd5e1", listStyle: "none", padding: 0 }}>
              <li style={{ padding: "6px 0" }}>
                • McKinsey Forward Program 2025 (Leadership & Problem-Solving)
              </li>
              <li style={{ padding: "6px 0" }}>
                • GDSC Tech Punchnama Workshop
              </li>
              <li style={{ padding: "6px 0" }}>
                • Robotics & IoT Workshop at IIT Indore
              </li>
              <li style={{ padding: "6px 0" }}>
                • Microsoft Learn Asia AI Odyssey Challenge
              </li>
            </ul>
          </div>
        </div>
      ),
    },
  ],
  Achievements: achievementNotes.map(note => ({
    id: note.id,
    title: note.title,
    preview: note.preview,
    content: (
      <Achievement
        image={note.image}
        title={note.achievementTitle}
        content={note.content}
        date={note.date}
        link={note.link}
      />
    ),
  })),
};
