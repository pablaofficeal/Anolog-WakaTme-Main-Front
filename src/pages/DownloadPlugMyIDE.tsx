import Footer from "../components/Footer"
import Menu from "../components/Menu"
import '../assets/css/download-pages.css'
import photo1 from '../assets/icon/download/photo_2026-05-15_14-32-25.webp'


function DownloadPlugMyIDE() {
    return (
        <div className="main-container">
            <Menu />
            <div className="main-text-title">
                <h1 className="titless">Download Plug My IDE</h1>
            </div>
            <div className="download-vs-code-marketplace">
                    <span className="download-text">Go to Vs Code Marketplace and download</span>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                        Download on VS Code Marketplace
                    </a>
                    <br />
                    <span className="and-text">And</span>
                    <p className=""></p>
                    <div className="instructions-with-pictures">
                        <img src={photo1} alt="screenshot1" className="all-screenshots" loading="lazy" />     
                    </div>


            </div>
            <Footer />
        </div>
    )
}
export default DownloadPlugMyIDE
