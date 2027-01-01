import { DEVELOPER } from '../data/project'

export default function Developer() {
  return (
    <section id="developer" className="band">
      <div className="in">
        <p className="eyebrow">About the developer</p>
        <h2>{DEVELOPER.name}</h2>
        <p className="lead">{DEVELOPER.intro}</p>
        <div className="dev-grid">
          <article className="panel">
            <h3>Experience</h3>
            <p>{DEVELOPER.experience}</p>
            <h3 className="mt">Completed projects</h3>
            {DEVELOPER.completedProjects.length ? (
              <ul className="ticks plain">
                {DEVELOPER.completedProjects.map(p => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">Project list to be added once verified.</p>
            )}
            <h3 className="mt">Awards &amp; recognition</h3>
            {DEVELOPER.awards.length ? (
              <ul className="ticks plain">
                {DEVELOPER.awards.map(a => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">Awards to be added once verified.</p>
            )}
          </article>
          <article className="panel">
            <h3>Vision</h3>
            <p>{DEVELOPER.vision}</p>
            <h3 className="mt">Quality commitment</h3>
            <p>{DEVELOPER.quality}</p>
            <em className="tag">Developer details to verify</em>
          </article>
        </div>
      </div>
    </section>
  )
}
