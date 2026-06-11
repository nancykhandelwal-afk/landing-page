import { useState } from 'react'

const faqs = [
  {
    question: 'Who can apply for these roles?',
    answer:
      'The Pan India Recruitment Drive is open to candidates with experience in Full Stack Development or QA Automation Engineering. Both freshers with strong fundamentals and experienced professionals are welcome to register and attend.',
  },
  {
    question: 'Is there any registration fee?',
    answer:
      'No! The Pan India Recruitment Drive is completely free to attend. Simply register your spot and show up on the day of the drive in your city.',
  },
  {
    question: 'What should I bring on the interview day?',
    answer:
      'Please bring a printed or digital copy of your updated resume, a valid photo ID, and your laptop if you have one. Be prepared for technical discussions and coding exercises.',
  },
  {
    question: 'How many interview rounds are there?',
    answer:
      'There are three interview rounds conducted on the same day: Technical Round 1, Technical Round 2, and a Final HR/Hiring Discussion. All rounds take place at the venue on the scheduled date for your city.',
  },
  {
    question: 'What happens if I cannot attend after registering?',
    answer:
      'If you are unable to attend, please inform us in advance so we can offer your slot to another candidate. Walk-ins may be accommodated based on availability, but registered candidates get priority.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  function toggle(index) {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq section-warm">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <div
              className={`faq-item${openIndex === index ? ' faq-item--open' : ''}`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
              >
                <span>{item.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
