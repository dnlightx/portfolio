const skills = [
  ['Languages', 'Python, JavaScript, TypeScript, SQL, HTML/CSS'],
  ['Backend & APIs', 'FastAPI, Node.js, Express.js, PostgreSQL, MySQL, Supabase, REST APIs, SQLAlchemy, Pydantic'],
  ['Frontend', 'React.js, Next.js, Tailwind CSS'],
  ['Cloud and DevOps', 'AWS, Cloudflare, Render, Railway, Docker'],
  ['Tools', 'Git, GitHub, Postman, Swagger/OpenAPI, Ngrok'],
  ['Engineering', 'Strong foundation in Data Structures & Algorithms, OOP, System Design, Testing'],
];

export default function Skills() {
  return (
    <section id="skills" className="home-section skills" tabIndex={-1} aria-labelledby="skills-title">
      <div className="section-heading">
        <h2 id="skills-title">Skills</h2>
      </div>
      <dl>
        {skills.map(([area, stack]) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>{stack}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
