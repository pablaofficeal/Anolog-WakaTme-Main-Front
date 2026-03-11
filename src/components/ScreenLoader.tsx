import '../assets/css/models/loder.css'
import ScreenLoaderText from './ScreenLoaderText'

function ScreenLoader() {
  return (
    <div aria-label="Dashboard is loading" aria-live="polite" className="screen" role="status">
      <div className="container" aria-hidden="true">
        <div className="top-left" />
        <div className="top-right" />
        <div className="bottom-left" />
        <div className="bottom-right" />
      </div>
      <div className="loader-container">
        <ScreenLoaderText />
      </div>
    </div>
  )
}

export default ScreenLoader
