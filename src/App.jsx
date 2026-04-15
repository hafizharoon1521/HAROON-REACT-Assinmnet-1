import "./index.css";

function App() {
  return (
    <>
      <div className="profile-container">
        
        <div className="card">

          <h1 className="name">Haroon</h1>

          <img
            className="profile-image"
            alt="Haroon's Profile"
          />

          <p className="bio">
            I am a student learning React and modern web development. I enjoy building clean and interactive user interfaces.
          </p>

          <h2>Skills</h2>
          <ul className="skills-list">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
          </ul>

          <footer className="footer">
            <p>© 2026 Haroon | React Assignment</p>
          </footer>

        </div>

      </div>
    </>
  );
}

export default App;