import FakeHeatMap from './fake/FakeHeatMap';

function ActivitySection() {
    return (
        <section className="activity-section">
            <div className="activity-container">
                <div className="section-header">
                    <h2 className="section-title">
                        <span className="section-number">01</span>
                        Activity over the year
                    </h2>
                    <div className="heatmap-legend">
                        <span>Less</span>
                        <div className="legend-grid">
                            <div className="legend-cell level-0"></div>
                            <div className="legend-cell level-1"></div>
                            <div className="legend-cell level-2"></div>
                            <div className="legend-cell level-3"></div>
                            <div className="legend-cell level-4"></div>
                        </div>
                        <span>More</span>
                    </div>
                </div>
                <FakeHeatMap />
                <div className="months-footer">
                    <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span>
                    <span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span>
                </div>
            </div>
        </section>
    );
}

export default ActivitySection;