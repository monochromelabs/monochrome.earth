import { marked } from 'marked'
import SubpageHeader from './SubpageHeader.jsx'
import termsOfServiceMarkdown from './terms-of-service.md?raw'

function TermsOfService() {
  const parsed = marked.parse(termsOfServiceMarkdown)
  const html = typeof parsed === 'string' ? parsed : ''

  return (
    <div className="subpage">
      <SubpageHeader />
      <main
        className="markdown-content"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

export default TermsOfService
