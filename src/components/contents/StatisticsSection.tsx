import androidstudio from '../../assets/icon/lllll/android-studio.webp'
import intellij from '../../assets/icon/lllll/intellij.webp'
import jetbrains from '../../assets/icon/lllll/jetbrains.webp'
import vsCode from '../../assets/icon/lllll/vs-code.webp'
import pycharm from '../../assets/icon/lllll/pycharm.webp'
import phpstorm from '../../assets/icon/lllll/php-storm.webp'
import clion from '../../assets/icon/lllll/Clion.webp'
import DownloadBTN from './DownloadBTN'



function StatisticsSection() {
    return (
        <section className="statistics-section">
            <div className="statistics-container">
                <div className="section-header">
                    <h2 className="section-title">Open source IDE plugins</h2>
                </div>
            </div>
            <div className="Ide-Images">
                <img className='ide-images' src={androidstudio} alt="android studio" loading="lazy" />
                <img className='ide-images' src={intellij} alt="intellij" loading="lazy" />
                <img className='ide-images' src={jetbrains} alt="jetbrains" loading="lazy" />
                <img className='ide-images' src={pycharm} alt="pycharm" loading="lazy" />
                <img className='ide-images' src={phpstorm} alt="phpstorm" loading="lazy" />
                <img className='ide-images' src={clion} alt="clion" loading="lazy" />
                <img className='ide-images' src={vsCode} alt="vs code" loading="lazy" />
            </div>
            <div className="Download-BTN">
                <DownloadBTN />
            </div>
        </section>
    );
}

export default StatisticsSection;