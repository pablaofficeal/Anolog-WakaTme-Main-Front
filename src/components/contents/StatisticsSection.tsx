import androidstudio from '../../assets/icon/android-studio.png'
import intellij from '../../assets/icon/intellij.png'
import jetbrains from '../../assets/icon/jetbrains.png'
import vsCode from '../../assets/icon/vs-code.png'
import pycharm from '../../assets/icon/pycharm.png'
import phpstorm from '../../assets/icon/php-storm.png'
import clion from '../../assets/icon/Clion.png'



function StatisticsSection() {
    return (
        <section className="statistics-section">
            <div className="statistics-container">
                <div className="section-header">
                    <h2 className="section-title">Open source IDE plugins</h2>
                </div>
            </div>
            <div className="Ide-Images">
                <img className='ide-images' src={androidstudio} alt="android studio" loading="eager" />
                <img className='ide-images' src={intellij} alt="intellij" loading="eager" />
                <img className='ide-images' src={jetbrains} alt="jetbrains" loading="eager" />
                <img className='ide-images' src={pycharm} alt="pycharm" loading="eager" />
                <img className='ide-images' src={phpstorm} alt="phpstorm" loading="eager" />
                <img className='ide-images' src={clion} alt="clion" loading="eager" />
                <img className='ide-images' src={vsCode} alt="vs code" loading="eager" />
            </div>
        </section>
    );
}

export default StatisticsSection;