import React from "react";
import './App.css';

function Sidebar() {
  return (
    <aside class="sidebar">
      <Profile/>
      <div class="contact-section">
        <h2>Contact</h2>
        <p><strong>Address<br/></strong> Lubao, Pampanga</p>
        <p><strong>Phone<br/></strong> +639762104294</p>
        <p><strong>E-mail<br/></strong> bomgalang.student@ua.edu.ph</p>
      </div>

      <div class="skills-section">
        <h2>Skills</h2>
        <ul>
          <li>Knowledge of SQL, relational database design, and query optimization from certification training.</li>
          <li>Familiar with TCP/IP, subnetting, routing basics, and LAN/WAN concepts from CCNA coursework.</li>
          <li>Exposure to Windows/Linux OS configuration, user management, and troubleshooting.</li>
          <li>Strong analytical approach to diagnosing technical issues and applying solutions.</li>
          <li>Ability to work effectively in group projects, present findings, and document technical processes clearly.</li>
        </ul>
      </div>
    </aside>
  );
}

function Profile() {
  return (
    <section class="profile-section">
      <img src="/profile.jpg" alt="Profile" />
      <h1>Bryan Oliver Galang</h1>
    </section>
  );
}

function Profile_content() {
  return <div class="profile-section-content">
    <p>
        Fresh IT graduate with a solid foundation in database management and computer networking.
        Certified in Database Fundamentals and CCNA: Introduction to Networks, with hands-on experience in SQL, relational database design, and basic router/switch configuration. 
        Adept at troubleshooting, system setup, and applying networking principles in lab and project environments. 
        Strong problem-solving skills, eager to contribute to IT infrastructure and development projects while continuously expanding technical expertise.
      </p>
  </div>
}

function Education() {
  return (
    <div class="education-section">
      <h2>Education</h2>
      <div class="education-item">
        <h3>Junior & Senior High School Graduate</h3>
        <p>Sta Cruz Academy of Lubao Inc. - Lubao</p>
      </div>
      <div class="education-item">
        <h3>Bachelor of Science: Information Technology</h3>
        <p>University of the Assumption - San Fernando, Pampanga</p>
      </div>
    </div>
  );
}

function JobEntry({ title, company, date, bullets }) {
  return (
    <div className="job-entry">
      <div className="job-columns">
        <div className="job-date">
          <p>{date}</p>
        </div>

        <div className="job-details">
          <h3>{title}</h3>
          {company && <p className="company">{company}</p>}
          <ul>
            {bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}


function Experience() {
  return (
    <div class="experience-section">
      <h2>Experience</h2>

      <JobEntry
        title="Database Design Project"
        company="Academic Project"
        date="2024"
        bullets={[
          "Designed and implemented a relational database system for a sample business case.",
          "Created Entity-Relationship Diagrams (ERD) and wrote SQL queries for data manipulation and reporting.",
          "Optimized queries for efficiency and ensured proper data normalization."
        ]}
      />

      <JobEntry
        title="Networking Lab Activities"
        company="Cisco Networking Academy"
        date="2024 - 2025"
        bullets={[
          "Configured routers and switches in Cisco Packet Tracer.",
          "Implemented VLANs, IP addressing, and subnetting to simulate real-world networking environments.",
          "Tested and troubleshot connectivity issues to ensure reliable performance."
        ]}
      />

      <JobEntry
        title="Capstone Project – Student Record Management System"
        company="University Project"
        date="2024"
        bullets={[
          "Developed a web-based system integrating database management for student records.",
          "Implemented CRUD (Create, Read, Update, Delete) functionality using SQL.",
          "Presented the system to faculty panel, highlighting scalability and data security features."
        ]}
      />

      <JobEntry
        title="IT Support Intern"
        date="2024"
        bullets={[
          "Assisted in troubleshooting basic hardware and software issues.",
          "Supported system setup, installation, and documentation of IT processes.",
          "Gained hands-on exposure to workplace IT practices and teamwork."
        ]}
      />

      <JobEntry
        title="Certification Projects"
        company="Independent Learning"
        date="2023 – 2024"
        bullets={[
          "Completed database certification labs demonstrating practical SQL knowledge.",
          "Finished CCNA: Introduction to Networks modules covering network configuration and troubleshooting.",
          "Applied classroom and certification learnings to simulated enterprise scenarios."
        ]}
      />
    </div>
  );
}

function Main() {
  return (
    <main class="main-content">
      <Profile_content />
      <Education />
      <Experience />
    </main>
  );
}

function App() {
  return (
    <div class="resume-container">
      <Sidebar />
      <Main />
    </div>
  );
}

export default App;
