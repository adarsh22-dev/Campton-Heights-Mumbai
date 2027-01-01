import { PROJECT, LEGAL } from '../data/project'

export default function Legal() {
  return (
    <section id="legal" className="band">
      <div className="in">
        <p className="eyebrow">Compliance &amp; legal</p>
        <h2>RERA and legal information</h2>
        <div className="cols">
          <article className="panel">
            <h3>MahaRERA registration</h3>
            <dl className="spec">
              <div>
                <dt>Registration number</dt>
                <dd>{LEGAL.reraNumber || 'Not yet supplied'}</dd>
              </div>
              <div>
                <dt>Verification link</dt>
                <dd>
                  {LEGAL.reraLink ? (
                    <a href={LEGAL.reraLink} target="_blank" rel="noopener">
                      View on MahaRERA
                    </a>
                  ) : (
                    'To be added'
                  )}
                </dd>
              </div>
              <div>
                <dt>Developer</dt>
                <dd>{LEGAL.developerDetails}</dd>
              </div>
            </dl>
            <p className="muted small">No registration number is displayed until a verified MahaRERA number is supplied.</p>
          </article>
          <article className="panel">
            <h3>Disclaimer</h3>
            <p>{LEGAL.disclaimer}</p>
            <p className="muted small">
              Privacy policy and terms &amp; conditions to be published here once the final legal text is approved.
              Contact: {PROJECT.phone}
              {PROJECT.email ? ', ' + PROJECT.email : ''}
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
