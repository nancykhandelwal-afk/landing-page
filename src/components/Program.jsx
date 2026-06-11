const schedule = [
  {
    time: '09:00 AM – 09:30 AM',
    title: 'Registration & Candidate Check-in',
    description: '',
  },
  {
    time: '09:30 AM – 10:00 AM',
    title: 'Company & Role Overview',
    description: '',
  },
  {
    time: '10:00 AM – 12:00 PM',
    title: 'Technical Interview Round 1',
    description: '',
  },
  {
    time: '12:00 PM – 02:00 PM',
    title: 'Technical Interview Round 2',
    description: '',
  },
  {
    time: '02:00 PM – 05:00 PM',
    title: 'Final Interview & Hiring Discussions',
    description: '',
  },
]

function Program() {
  return (
    <section className="program section-warm">
      <div className="container">
        <h2 className="section-title">Program Schedule</h2>
        <div className="timeline">
          {schedule.map((item, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-time">{item.time}</div>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Program
