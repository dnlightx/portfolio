const socials = [
  ['Email', 'omifisayopromise5@gmail.com', 'mailto:omifisayopromise5@gmail.com'],
  ['GitHub', '@dnlightx', 'https://github.com/dnlightx'],
  ['LinkedIn', 'Promise Omisakin', 'https://www.linkedin.com/in/promiseomisakin/'],
  ['X (Twitter)', '@dnlightx', 'https://x.com/dnlightx'],
  ['LeetCode', 'dnlight', 'https://leetcode.com/u/dnlight/'],
  ['Codeforces', 'dnlight.', 'https://codeforces.com/profile/dnlight.'],
];

export default function Socials() {
  return (
    <section className="page contact" aria-labelledby="contact-title">
      <h1 id="contact-title">Contact</h1>
      <div className="contact-layout">
        <address>
          <ul className="contact-list" role="list">
            {socials.map(([label, handle, href]) => (
              <li key={label}>
                <a href={href}>
                  <strong>{label}</strong>
                  <span className="contact-handle">{handle}</span>
                  <span className="contact-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </address>

        <div className="resume">
          <h2>Resume</h2>
          <a className="button" href="/Promise_Omisakin_CV.pdf" target="_blank" rel="noopener" aria-label="Open resume (opens in a new tab)">
            Open resume <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
