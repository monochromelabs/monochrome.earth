import { marked } from 'marked'
import SubpageHeader from './SubpageHeader.jsx'
import privacyPolicyMarkdown from './privacy-policy.md?raw'

function PrivacyPolicy() {
  const parsed = marked.parse(privacyPolicyMarkdown)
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

export default PrivacyPolicy
