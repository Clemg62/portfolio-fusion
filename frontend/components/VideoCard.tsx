import React, { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { Realisation } from '../data/realisations';

export const VideoCard: React.FC<{ projet: Realisation; onOpen: () => void }> = ({ projet, onOpen }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [survol, setSurvol] = useState(false);

  const entrer = () => {
    setSurvol(true);
    videoRef.current?.play().catch(() => {});
  };

  const sortir = () => {
    setSurvol(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={entrer}
      onMouseLeave={sortir}
      className={`group relative block w-full overflow-hidden rounded-2xl bg-black text-left border border-white/10 hover:border-brand-lime/60 transition-colors ${
        projet.format === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'
      }`}
    >
      <img
        src={projet.poster}
        alt={projet.titre}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${survol ? 'opacity-0' : 'opacity-100'}`}
      />
      <video
        ref={videoRef}
        src={projet.video}
        muted
        loop
        playsInline
        preload="none"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${survol ? 'opacity-100' : 'opacity-0'}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-white/10 p-5 backdrop-blur-md transition-opacity group-hover:opacity-0">
        <Play className="h-7 w-7 fill-white text-white" />
      </div>

      <div className="absolute bottom-0 left-0 w-full p-5">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {projet.categories.map((c) => (
            <span key={c} className="rounded-full bg-brand-lime px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-brand-ink">
              {c}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-white">{projet.titre}</h3>
        <p className="text-sm text-white/70">{projet.client}</p>
      </div>
    </button>
  );
};

export const VideoModal: React.FC<{ projet: Realisation | null; onClose: () => void }> = ({ projet, onClose }) => {
  useEffect(() => {
    if (!projet) return;
    const echap = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', echap);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', echap);
      document.body.style.overflow = '';
    };
  }, [projet, onClose]);

  if (!projet) return null;

  const vertical = projet.format === 'vertical';

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={projet.titre}
    >
      <button
        onClick={onClose}
        className="absolute right-5 top-5 text-white transition-colors hover:text-brand-lime"
        aria-label="Fermer"
      >
        <X size={40} />
      </button>

      <div
        className={`flex w-full flex-col items-center gap-4 ${vertical ? 'max-w-md' : 'max-w-5xl'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl ${
            vertical ? 'aspect-[9/16] h-[78vh] max-w-full' : 'aspect-video w-full'
          }`}
        >
          {projet.youtubeId ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${projet.youtubeId}?autoplay=1`}
              title={projet.titre}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video src={projet.video} poster={projet.poster} controls autoPlay playsInline className="h-full w-full bg-black" />
          )}
        </div>
        <div className="w-full text-center">
          <p className="text-lg font-bold text-white">
            {projet.titre} <span className="font-normal text-white/60">· {projet.client}</span>
          </p>
          <p className="mx-auto mt-1 max-w-xl text-sm text-white/70">{projet.description}</p>
        </div>
      </div>
    </div>
  );
};
