import { useState } from 'react'
import SubpageHeader from './SubpageHeader.jsx'

const SUPPORT_EMAIL = 'info@monochrome.earth'

function Support() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedEmail = email.trim().toLowerCase()
    if (!name.trim() || !trimmedEmail || !subject.trim() || !message.trim()) {
      setErrorMsg('Please fill out all fields.')
      return
    }
    if (!trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.')
      return
    }

    setErrorMsg('')
    const body = `Name: ${name.trim()}\nEmail: ${trimmedEmail}\n\n${message.trim()}`
    const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      `Support: ${subject.trim()}`,
    )}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  const clearError = () => {
    if (errorMsg) setErrorMsg('')
  }

  return (
    <div className="subpage">
      <SubpageHeader />
      <main className="subpage-content">
        <h1 className="subpage-title">Support</h1>
        <p className="subpage-lede">
          Have a question or issue? Fill out the form below and your email app
          will open with everything pre-filled — or write to us directly at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>

        <form className="support-form" onSubmit={handleSubmit} noValidate>
          <div className="support-row">
            <div className="support-field">
              <label htmlFor="support-name">Name</label>
              <input
                id="support-name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  clearError()
                }}
                autoComplete="name"
              />
            </div>
            <div className="support-field">
              <label htmlFor="support-email">Email</label>
              <input
                id="support-email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  clearError()
                }}
                autoComplete="email"
              />
            </div>
          </div>
          <div className="support-field">
            <label htmlFor="support-subject">Subject</label>
            <input
              id="support-subject"
              type="text"
              placeholder="What's this about?"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value)
                clearError()
              }}
            />
          </div>
          <div className="support-field">
            <label htmlFor="support-message">Message</label>
            <textarea
              id="support-message"
              placeholder="Describe your issue or question in detail..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value)
                clearError()
              }}
              rows={6}
            />
          </div>
          {errorMsg && <p className="support-error">{errorMsg}</p>}
          <button className="support-submit" type="submit">
            Send
          </button>
        </form>

        <p className="subpage-footer-links">
          <a href="/">monochrome.earth</a>
          <span aria-hidden="true"> · </span>
          <a href="/terms-of-service">Terms of Service</a>
          <span aria-hidden="true"> · </span>
          <a href="/privacy-policy">Privacy Policy</a>
        </p>
      </main>
    </div>
  )
}

export default Support
