import { useEffect, useRef } from 'react';

const timelineImages = [
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26-214911_hyprshot.webp', import.meta.url).href,
    caption: 'Overview of the new dashboard flow',
  },
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26-214929_hyprshot.webp', import.meta.url).href,
    caption: 'Visual stats and activity chart',
  },
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26-215012_hyprshot.webp', import.meta.url).href,
    caption: 'Project timeline with code commits',
  },
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26-215331_hyprshot.webp', import.meta.url).href,
    caption: 'Heatmap showing daily productivity',
  },
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26-215316_hyprshot.webp', import.meta.url).href,
    caption: 'Project page overview',
  },
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26-215346_hyprshot.webp', import.meta.url).href,
    caption: 'Example of creating a bio',
  },
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26-215429_hyprshot.webp', import.meta.url).href,
    caption: 'Detailed project statistics',
  },
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26-215457_hyprshot.webp', import.meta.url).href,
    caption: 'Profile pictures and editing',
  },
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26-215528_hyprshot.webp', import.meta.url).href,
    caption: 'Overview of advanced settings',
  },
  {
    src: new URL('../../assets/icon/lllll/main/2026-06-26 23-23-03.gif', import.meta.url).href,
    caption: 'Auth Pipeline Preview',
  }
];

function TimelineImageSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    const cards = sectionRef.current?.querySelectorAll('.timeline-image-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="timeline-image-section" ref={sectionRef}>
      <div className="timeline-image-container">
        <div className="timeline-image-grid">
          {timelineImages.map((item, index) => (
            <div
              key={item.src}
              className={`timeline-image-card animate-on-scroll ${index % 2 === 0 ? 'left' : 'right'}`}
              style={{ '--animation-order': index } as React.CSSProperties}
            >
              <div className="timeline-image-inner">
                <img src={item.src} alt={`Site Preview ${index + 1}`} loading="lazy" style={{ width: '100%', height: 'auto' }} />
                <div className="timeline-caption">{item.caption}</div>
                <div className="timeline-dot"></div>
                <div className="timeline-connector"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TimelineImageSection;
