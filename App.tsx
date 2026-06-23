import './App.css'

function App() {
  return (
    <>
      {/* NAV */}
      <nav>
        <span className="nav-logo">YourName.dev</span>
        <div className="nav-links">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="mailto:you@email.com">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <div className="hero-tag">👋 Available for work</div>
        <h1>Hi, I'm <span>Your Name</span>.<br />I build things for the web.</h1>
        <p className="hero-desc">
          A beginner web developer learning React and TypeScript. I love turning ideas into clean, interactive experiences.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn-primary">View my projects ↓</a>
          <a href="mailto:you@email.com" className="btn-outline">Get in touch</a>
        </div>
      </div>

      <hr className="section-divider" />

      {/* SKILLS */}
      <section id="skills">
        <div className="section-label">What I work with</div>
        <h2 className="section-title reveal">Skills</h2>
        <div className="skills-grid">

          <div className="skill-card reveal">
            <div className="skill-icon">⚛️</div>
            <div className="skill-name">React</div>
            <div className="skill-level">Learning</div>
            <div className="skill-bar-bg"><div className="skill-bar" style={{width:'55%'}}></div></div>
          </div>

          <div className="skill-card reveal">
            <div className="skill-icon">🔷</div>
            <div className="skill-name">TypeScript</div>
            <div className="skill-level">Beginner</div>
            <div className="skill-bar-bg"><div className="skill-bar" style={{width:'40%'}}></div></div>
          </div>

          <div className="skill-card reveal">
            <div className="skill-icon">🎨</div>
            <div className="skill-name">CSS</div>
            <div className="skill-level">Comfortable</div>
            <div className="skill-bar-bg"><div className="skill-bar" style={{width:'65%'}}></div></div>
          </div>

          <div className="skill-card reveal">
            <div className="skill-icon">🌐</div>
            <div className="skill-name">HTML</div>
            <div className="skill-level">Comfortable</div>
            <div className="skill-bar-bg"><div className="skill-bar" style={{width:'70%'}}></div></div>
          </div>

          <div className="skill-card reveal">
            <div className="skill-icon">🐙</div>
            <div className="skill-name">Git & GitHub</div>
            <div className="skill-level">Learning</div>
            <div className="skill-bar-bg"><div className="skill-bar" style={{width:'45%'}}></div></div>
          </div>

          <div className="skill-card reveal">
            <div className="skill-icon">⚡</div>
            <div className="skill-name">Vite</div>
            <div className="skill-level">Beginner</div>
            <div className="skill-bar-bg"><div className="skill-bar" style={{width:'35%'}}></div></div>
          </div>

        </div>
      </section>

      <hr className="section-divider" />

      {/* PROJECTS */}
      <section id="projects">
        <div className="section-label">Things I've built</div>
        <h2 className="section-title reveal">Projects</h2>
        <div className="projects-grid">

          <div className="project-card reveal">
            <div className="project-top">
              <div className="project-icon">📝</div>
              <div className="project-links">
                <a href="#" className="project-link">GitHub</a>
                <a href="#" className="project-link">Live ↗</a>
              </div>
            </div>
            <div className="project-title">To-Do App</div>
            <div className="project-desc">A simple task manager built with React and TypeScript. My first real project — taught me about state and components.</div>
            <div className="project-tags">
              <span className="tag">React</span>
              <span className="tag">TypeScript</span>
              <span className="tag">CSS</span>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-top">
              <div className="project-icon">🌤️</div>
              <div className="project-links">
                <a href="#" className="project-link">GitHub</a>
                <a href="#" className="project-link">Live ↗</a>
              </div>
            </div>
            <div className="project-title">Weather App</div>
            <div className="project-desc">Fetches live weather data using the OpenWeatherMap API. Learned how to use fetch and handle async data in React.</div>
            <div className="project-tags">
              <span className="tag">React</span>
              <span className="tag">API</span>
              <span className="tag">TypeScript</span>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-top">
              <div className="project-icon">🎨</div>
              <div className="project-links">
                <a href="#" className="project-link">GitHub</a>
                <a href="#" className="project-link">Live ↗</a>
              </div>
            </div>
            <div className="project-title">This Portfolio</div>
            <div className="project-desc">Built with HTML, CSS, and vanilla JS. My first website — you're looking at it right now!</div>
            <div className="project-tags">
              <span className="tag">HTML</span>
              <span className="tag">CSS</span>
              <span className="tag">JavaScript</span>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer>
        Built with ❤️ by Your Name &nbsp;·&nbsp; <a href="mailto:you@email.com">you@email.com</a>
      </footer>
    </>
  )
}

export default App
