import "./index.css";

function App() {
  return (
    <>
      <div className="profile-container">
        
        <div className="card">

          <h1 className="name">Haroon</h1>

          <img
            className="profile-image"
            src="https://scontent.fpew2-1.fna.fbcdn.net/v/t39.30808-6/470196588_585110057393207_8993128186922118844_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=53a332&_nc_eui2=AeFCtC_foELcH3wfSntFZuAq0AVwiFfw1w_QBXCIV_DXD2hWiz2XRSoJ-YUPjUgGiAfdFFFAVfRozDu5lK725Qrr&_nc_ohc=CVRbelSpu5wQ7kNvwHex02d&_nc_oc=Adq8vPbqUbTStrkcMzz_NMt1KCMlHWvxS6ko5OvjqowDevlGkAt4GWfv_5YJ1fiAvRxzT1fyrMqwNLpFrVhP7HLI&_nc_zt=23&_nc_ht=scontent.fpew2-1.fna&_nc_gid=_09sxG4-5SZSZa_WSaJNbA&_nc_ss=7a3a8&oh=00_Af2pdH7m9XpvzbGX2XVxcAg1dDn1BPd8HcD5FIZLXHJJuQ&oe=69E4F2C4"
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