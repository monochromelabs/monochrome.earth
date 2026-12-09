import SubpageHeader from './SubpageHeader.jsx'

const features = [
  {
    title: 'Persona-led conversations',
    body: 'Meet voices from history, contemporary life, and imagined worlds. Create an original persona with a short description and a profile image, then step into a conversation shaped around them.',
  },
  {
    title: 'On-device AI',
    body: 'milieu runs inference on your device with Thistle. Your prompts and conversation history are not sent to a hosted AI provider.',
  },
  {
    title: 'Grounded, when you want it',
    body: 'Persona portrayals can be grounded in Wikipedia articles, personality-search snippets, and web research for specific factual questions. Online lookups are separate from local inference, and chats continue offline from saved context.',
  },
  {
    title: 'Yours to keep',
    body: 'Browse, reopen, export, or permanently delete saved milieus. Import and export .milieu files to carry persona details between devices.',
  },
]

function Milieu() {
  return (
    <div className="subpage">
      <SubpageHeader />
      <main className="subpage-content">
        <p className="eyebrow">A MONOCHROME LABS project</p>
        <h1 className="subpage-title">milieu</h1>
        <p className="subpage-lede">
          A multiversal chat app. Step across eras and imagined worlds into
          persona-led conversations — with the AI running on your device, not
          in someone else&apos;s data center.
        </p>

        <div className="subpage-rule" />

        <section className="feature-list" aria-label="What milieu does">
          {features.map((feature, index) => (
            <article className="feature" key={feature.title}>
              <span className="feature-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h2>{feature.title}</h2>
                <p>{feature.body}</p>
              </div>
            </article>
          ))}
        </section>

        <div className="subpage-rule" />

        <section className="privacy-note" aria-labelledby="milieu-privacy">
          <h2 id="milieu-privacy">Privacy, in plain terms</h2>
          <p>
            Conversation prompts and history stay on your device. Online
            retrieval is separate from local inference: when milieu looks
            something up, it sends the persona&apos;s name or a search query to
            Wikipedia or DuckDuckGo — never your full conversation history.
            Family friendly mode is on by default, with best-effort,
            general-audience content checks.
          </p>
        </section>

        <p className="subpage-footer-links">
          <a href="/">monochrome.earth</a>
          <span aria-hidden="true"> · </span>
          <a href="/support">Support</a>
          <span aria-hidden="true"> · </span>
          <a href="/privacy-policy">Privacy Policy</a>
        </p>
      </main>
    </div>
  )
}

export default Milieu
