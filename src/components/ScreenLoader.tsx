import '../assets/css/models/loder.css'
import ScreenLoaderText from './ScreenLoaderText'

function ScreenLoader() {
  return (
    <div
      aria-label="Dashboard is loading"
      aria-live="polite"
      className="screen-loader"
      role="status"
    >
      <div className="screen-loader__content">
        <div aria-hidden="true" className="screen-loader__animation">
          <div className="screen-loader__piece screen-loader__piece--top-left" />
          <div className="screen-loader__piece screen-loader__piece--top-right" />
          <div className="screen-loader__piece screen-loader__piece--bottom-left" />
          <div className="screen-loader__piece screen-loader__piece--bottom-right" />
        </div>
        <ScreenLoaderText />
      </div>
    </div>
  )
}

export default ScreenLoader
