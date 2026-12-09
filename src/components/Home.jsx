import { Link } from 'react-router-dom';
import Projects from './Projects';
import Skills from './Skills';

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="intro">
        <p className="hero-role">Software engineer</p>
        <h1 id="intro">Promise Omisakin</h1>
        <p className="intro">
          I’m a software engineer who enjoys building software and creating solutions.
          I’m also a mathematics senior at the University of Lagos.
        </p>
        <div className="actions">
          <Link to="/#projects" className="button button-primary">View projects <span className="button-arrow" aria-hidden="true">↓</span></Link>
          <Link to="/contact" className="button button-secondary">Contact</Link>
        </div>
      </section>

      <Projects />
      <Skills />
      <section className="home-section hobbies" aria-labelledby="hobbies-title">
        <h2 id="hobbies-title">Hobbies</h2>
        <ul role="list">
          <li>Math</li>
          <li><a href="https://www.chess.com/member/algolight">Chess</a></li>
          <li><a href="https://codeforces.com/profile/dnlight.">Competitive programming</a></li>
        </ul>
      </section>
    </>
  );
}
