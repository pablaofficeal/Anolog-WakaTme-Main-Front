import FakeHeatMap from './fake/FakeHeatMap'
import PublicTimeApi from './public/Time'

function HeroSection() {
    return (
        <section className="hero-section">
            <FakeHeatMap />
            <PublicTimeApi />
        </section>
    )
}

export default HeroSection
