import { useState, useEffect } from 'react';
import { images } from '../../data/siteData.js';
import loungeImg from '../../assets/images/lounge.jpg';
import Button from '../common/Button.jsx';
import './GalleryPreview.css';

const items = [
  { src: images.hookahDetail, cap: 'Engraved steel detail', alt: 'Engraved steel hookah stem with red accents and smoke' },
  { src: loungeImg, cap: 'The main lounge', alt: 'Lounge with warm lighting and majlis seating' },
  { src: images.torchLight, cap: 'Coals lit fresh', alt: 'Torch lighter lighting coals on a hookah bowl' },
  { src: images.hookahRed, cap: 'Red hose hookah', alt: 'Full hookah with red hose on a wooden table' },
  { src: images.coalsBowl, cap: 'Foil-sealed bowls', alt: 'Coals on a foil bowl' },
  { src: images.streetSign, cap: 'Find us on Haldon St', alt: 'Now open street sign for The Smoke Hauz' },
];

export default function GalleryPreview() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section className="section gallery-preview">
      <div className="wrap">
        <div className="section-head center">
          <span className="kicker">Gallery</span>
          <h2>A look inside The Smoke Hauz</h2>
          <p>Fresh coals, steel detail and a warm room made for long evenings.</p>
        </div>

        <div className="gallery-preview__grid">
          {items.map((it) => (
            <button
              key={it.cap}
              type="button"
              className="gallery-preview__tile shine"
              onClick={() => setOpen(it)}
              aria-label={`Enlarge: ${it.alt}`}
            >
              <img src={it.src} alt={it.alt} loading="lazy" draggable="false" />
              <span className="gallery-preview__cap">{it.cap}</span>
            </button>
          ))}
        </div>

        <div className="gallery-preview__more">
          <Button to="/gallery" variant="ghost">View full gallery</Button>
        </div>
      </div>

      {open && (
        <div className="gallery-preview__lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <img src={open.src} alt={open.alt} />
          <button type="button" className="gallery-preview__close" aria-label="Close">&times;</button>
        </div>
      )}
      <div className="section-divider" aria-hidden="true" />
    </section>
  );
}
