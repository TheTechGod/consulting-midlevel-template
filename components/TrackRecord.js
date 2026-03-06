const records = [
  {
    logo: '[CLIENT LOGO]',
    title: 'Interim Executive Director - [NON-PROFIT NAME]',
    meta: 'Executive search director and organizational engagement.',
    quote: '"Result-focused leader... capable of funding needed troubled donations."',
    author: 'Board President, [Client Name]',
  },
  {
    logo: '[CLIENT LOGO]',
    title: 'Interim Executive Director - [NON-PROFIT NAME]',
    meta: 'Strategic advice on governance and operational engagement.',
    quote: '"Result-focused leader... capable of turning around troubled situations."',
    author: 'Board President, [Client Name]',
  },
  {
    logo: '[ORGANIZATION LOGO]',
    title: 'Project Manager - [CITY PROJECT]',
    meta: 'Project Manager - calibration and communication projects.',
    quote: '"Delivers highly adaptable... capable of turning around troubled situations."',
    author: 'Board President, [Client Name]',
  },
  {
    logo: '[CLIENT LOGO]',
    title: 'Interim Executive Director - [NON-PROFIT NAME]',
    meta: 'Executive search director and organizational engagement.',
    quote: '"Result-focused leader... capable of funding needed troubled donations."',
    author: 'Board President, [Client Name]',
  },
  {
    logo: '[CLIENT LOGO]',
    title: 'Project Manager - [CITY PROJECT]',
    meta: 'Project Manager - governance and operational engagement.',
    quote: '"Delivers highly adaptable... capable of turning around troubled situations."',
    author: 'Board President, [Client Name]',
  },
  {
    logo: '[ORGANIZATION LOGO]',
    title: 'Project Manager - [CITY PROJECT]',
    meta: 'Project Manager - governance and operational engagement.',
    quote: '"Delivers highly adaptable... capable of turning around troubled situations."',
    author: 'Board President, [Client Name]',
  },
]

export default function TrackRecord() {
  return (
    <section className="track-record-section">
      <div className="track-record-header">
        <h2 className="track-record-title">PROVEN TRACK RECORD</h2>
        <div className="title-underline"></div>
      </div>

      <div className="track-grid">
        {records.map((record, i) => (
          <div className="track-card" key={i}>
            <div className="client-logo-box">{record.logo}</div>
            <h4 className="case-title">{record.title}</h4>
            <p className="case-meta">{record.meta}</p>
            <p className="case-quote">{record.quote}</p>
            <p className="case-author">{record.author}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
