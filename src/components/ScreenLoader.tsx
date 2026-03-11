import '../assets/css/models/loder.css'
import ScreenLoaderText from './ScreenLoaderText'

const Loader = () => {
    return (
        <>
        <div className="container">
            <div className="top-left" />
            <div className="top-right" />
            <div className="bottom-left" />
            <div className="bottom-right" />
        </div>
        <div className="loader-container">
            <ScreenLoaderText />
        </div>
        </>
    );
}

export default Loader;
