import { useEffect, useRef } from 'react';

const imageSources = [
  new URL('../../assets/icon/lllll/main/2026-06-26-214911_hyprshot.webp', import.meta.url).href,
  new URL('../../assets/icon/lllll/main/2026-06-26-214929_hyprshot.webp', import.meta.url).href,
  new URL('../../assets/icon/lllll/main/2026-06-26-215012_hyprshot.webp', import.meta.url).href,
  new URL('../../assets/icon/lllll/main/2026-06-26-215316_hyprshot.webp', import.meta.url).href,
  new URL('../../assets/icon/lllll/main/2026-06-26-215331_hyprshot.webp', import.meta.url).href,
  new URL('../../assets/icon/lllll/main/2026-06-26-215346_hyprshot.webp', import.meta.url).href,
  new URL('../../assets/icon/lllll/main/2026-06-26-215429_hyprshot.webp', import.meta.url).href,
  new URL('../../assets/icon/lllll/main/2026-06-26-215457_hyprshot.webp', import.meta.url).href,
  new URL('../../assets/icon/lllll/main/2026-06-26-215528_hyprshot.webp', import.meta.url).href,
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
          {imageSources.map((src, index) => (
            <div
              key={src}
              className={`timeline-image-card animate-on-scroll ${index % 2 === 0 ? 'left' : 'right'}`}
              style={{ '--animation-order': index } as React.CSSProperties}
            >
              <img src={src} alt={`Timeline screenshot ${index + 1}`} />
              <div className="timeline-dot"></div>
              <div className="timeline-connector"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TimelineImageSection;
