import androidstudio from '../../assets/icon/lllll/android-studio.webp'
import intellij from '../../assets/icon/lllll/intellij.webp'
import jetbrains from '../../assets/icon/lllll/jetbrains.webp'
import vsCode from '../../assets/icon/lllll/vs-code.webp'
import pycharm from '../../assets/icon/lllll/pycharm.webp'
import phpstorm from '../../assets/icon/lllll/php-storm.webp'
import clion from '../../assets/icon/lllll/Clion.webp'
import DownloadBTN from './DownloadBTN'

function IdeImages({ hidden = false }: { hidden?: boolean }) {
    return (
        <div className="Ide-Images" aria-hidden={hidden || undefined}>
            <img className='ide-images' src={androidstudio} alt={hidden ? '' : 'android studio'} loading="lazy" />
            <img className='ide-images' src={intellij} alt={hidden ? '' : 'intellij'} loading="lazy" />
            <img className='ide-images' src={jetbrains} alt={hidden ? '' : 'jetbrains'} loading="lazy" />
            <img className='ide-images' src={pycharm} alt={hidden ? '' : 'pycharm'} loading="lazy" />
            <img className='ide-images' src={phpstorm} alt={hidden ? '' : 'phpstorm'} loading="lazy" />
            <img className='ide-images' src={clion} alt={hidden ? '' : 'clion'} loading="lazy" />
            <img className='ide-images' src={vsCode} alt={hidden ? '' : 'vs code'} loading="lazy" />
        </div>
    )
}


function StatisticsSection() {
    return (
        <section className="statistics-section">
            <div className="statistics-container">
                <div className="section-header">
                    <h2 className="section-title">Open source IDE plugins</h2>
                </div>
            </div>
            <div className="ide-marquee">
                <div className="ide-marquee__track">
                    {[0, 1].map((sequenceIndex) => (
                        <div
                            className="ide-marquee__sequence"
                            key={sequenceIndex}
                            aria-hidden={sequenceIndex === 1 || undefined}
                        >
                            {[0, 1, 2].map((copyIndex) => (
                                <IdeImages
                                    key={copyIndex}
                                    hidden={sequenceIndex === 1 || copyIndex > 0}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <div className="Download-BTN">
                <DownloadBTN />
            </div>
        </section>
    )
}

export default StatisticsSection