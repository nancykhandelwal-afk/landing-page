import { useState } from 'react'

function Registration() {
  const [form, setForm] = useState({ name: '', email: '', company: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required.'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!form.company.trim()) newErrors.company = 'Company or organization is required.'
    return newErrors
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSubmitting(true)

    // Submit to Netlify Forms
    const formData = new FormData()
    formData.append('form-name', 'registration')
    formData.append('name', form.name)
    formData.append('email', form.email)
    formData.append('company', form.company)

    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      })
      setSubmitted(true)
    } catch (err) {
      alert('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section className="registration section-light" id="registration">
        <div className="container">
          <div className="success-message">
            <div className="success-icon">🎉</div>
            <h2>You're registered!</h2>
            <p>
              Thanks, <strong>{form.name}</strong>! We've saved your spot at the Pan India
              Recruitment Drive 2026. Check your inbox at <strong>{form.email}</strong> for a
              confirmation email.
            </p>
            <p>We can't wait to see you at your city's drive!</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="registration section-light" id="registration">
      <div className="container">
        <h2 className="section-title">Register for the Recruitment Drive</h2>
        <p className="registration-subtitle">
          Spots are limited — secure yours today. It's completely free!
        </p>
        <form
          className="reg-form"
          name="registration"
          method="POST"
          data-netlify="true"
          onSubmit={handleSubmit}
          noValidate
        >
          {/* Required hidden field for Netlify Forms */}
          <input type="hidden" name="form-name" value="registration" />

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Jane Smith"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="company">Company / Organization</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Acme Inc. or Student"
              value={form.company}
              onChange={handleChange}
              className={errors.company ? 'input-error' : ''}
            />
            {errors.company && <span className="error-text">{errors.company}</span>}
          </div>

          <button type="submit" className="btn-primary btn-submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Secure My Spot'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Registration
