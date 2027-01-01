import { CONSTRUCTION } from '../data/project'

export default function Construction() {
  return (
    <section id="updates" className="band alt">
      <div className="in">
        <p className="eyebrow">Construction updates</p>
        <h2>Project progress timeline</h2>
        <p className="lead">
          Expected possession: <b>{CONSTRUCTION.possession}</b>. Update the timeline in{' '}
          <code>src/data/project.js</code> without touching the layout.
        </p>
        <ol className="timeline">
          {CONSTRUCTION.milestones.map(m => (
            <li key={m.month + m.title}>
              <span className="when">{m.month}</span>
              <div>
                <h3>
                  {m.title}
                  {m.status === 'placeholder' && <em className="tag">To verify</em>}
                </h3>
                <p>{m.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="note small">
          Construction photographs and verified monthly updates will appear here once supplied by the project team.
        </p>
      </div>
    </section>
  )
}
