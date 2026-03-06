const services = [
  {
    icon: '🌉',
    name: 'Interim Executive Director',
    desc: 'Stepping in to stabilize and connect the team, Advocacy and strategic development.',
  },
  {
    icon: '🤝',
    name: 'Non-profit Consulting',
    desc: 'Strategic advice on governance and improving operational efficiency and resilience.',
  },
  {
    icon: '🎤',
    name: 'Non-profit Facilitating',
    desc: 'Designing advice and options regarding negotiating key areas, Advocacy and Justice.',
  },
]

export default function Services() {
  return (
    <section className="services-section">
      <div className="section-header-bar">
        <div className="header-accent"></div>
        <h2 className="section-title">SERVICES OFFERED</h2>
      </div>

      <div className="services-container">
        {services.map((service, i) => (
          <div className="service-card" key={i}>
            <div className="service-icon">{service.icon}</div>
            <h4 className="service-name">{service.name}</h4>
            <p className="service-desc">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
