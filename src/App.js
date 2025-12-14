import "./App.css";

function App() {
  return (
    <div className="layout">
      <div className="sidebar">
        <h2>Usha H</h2>
        <p className="role">B.E. Information Science & Engineering (2025)</p>
        <ul>
          <li>Career Objective</li>
          <li>Education</li>
          <li>Skills</li>
          <li>Project</li>
          <li>Certifications</li>
          <li>Contact</li>
        </ul>
      </div>

      <div className="content">
        <section>
          <h1>Career Objective</h1>
          <p>
            Motivated and enthusiastic Information Science graduate from Raja
            Reddy Institute of Technology (2025), with strong foundations in
            Python, HTML, CSS, and SQL. Eager to start a professional career and
            contribute to organizational growth.
          </p>
        </section>

        <section>
          <h1>Education</h1>
          <p>B.E. – Information Science & Engineering</p>
          <p>Raja Reddy Institute of Technology | 2025</p>
        </section>

        <section>
          <h1>Technical Skills</h1>
          <ul>
            <li>Python</li>
            <li>SQL</li>
            <li>Django</li>
            <li>Flask</li>
            <li>JavaScript</li>
            <li>HTML</li>
            <li>CSS</li>
          </ul>
        </section>

        <section>
          <h1>Academic Project</h1>
          <h3>ALPHA — Application for Live Updates on ICDS Schemes</h3>
          <p>
            Blockchain-enabled digital platform with KNN-based facial
            recognition for secure authentication and real-time data tracking in
            Anganwadi centres. Uses smart contracts, IPFS storage, and
            permissioned blockchain.
          </p>
        </section>

        <section>
          <h1>Certifications</h1>
          <ul>
            <li>Internship Certification on Python & Machine Learning (2023)</li>
            <li>Internship Certification on Python Programming (2022)</li>
            <li>Data Science Foundations – Great Learning (2024)</li>
          </ul>
        </section>

        <section>
          <h1>Contact</h1>
          <p>📞 8971853983</p>
          <p>📧 usha.hraju79ua@gmail.com</p>
          <p>📍 Bangalore, Nelamangala</p>
          <p>
            LinkedIn:{" "}
            <a href="https://www.linkedin.com/in/usha79ashu" target="_blank">
              Profile
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}

export default App;
