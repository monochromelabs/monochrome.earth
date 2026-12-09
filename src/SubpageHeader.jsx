import logo from './assets/ml-icon.png'

function SubpageHeader() {
  return (
    <header className="subpage-header">
      <a className="subpage-wordmark" href="/" aria-label="Back to MONOCHROME LABS">
        <img src={logo} alt="" className="wordmark-logo" />
        <span className="wordmark-text">MONOCHROME<span>LABS.</span></span>
      </a>
      <a className="subpage-back" href="/">
        Back to home
      </a>
    </header>
  )
}

export default SubpageHeader
