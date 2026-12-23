import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';

/**
 * A lesson image that opens full-screen on tap. Detailed source material — a tablet photograph, a long
 * ECG strip, a dense diagram — is unreadable at column width on a phone; this needs no author effort and
 * no format change. Inside the viewer: tap the image to switch between fit-to-screen and zoomed in,
 * scroll (or drag on touch) to pan, Esc or the button to close. Focus returns to the image afterwards.
 */
export function ZoomableImage({ src, alt, title }: { src: string; alt: string; title?: string }) {
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState(false);
  const [fullWidth, setFullWidth] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const viewer = dialog.current!;
    viewer.showModal();
    close.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { viewer.close(); document.body.style.overflow = overflow; trigger.current?.focus(); };
  }, [open]);

  return (
    <>
      <button ref={trigger} type="button" className="zoomable" onClick={() => { setFull(false); setOpen(true); }} aria-label={`Enlarge image: ${alt}`}>
        <img src={src} alt={alt} title={title} />
      </button>
      {open && createPortal(
        <dialog ref={dialog} onCancel={() => setOpen(false)} className="lightbox" aria-label={alt || 'Image'} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className={`lightbox-stage ${full ? 'full' : 'fit'}`} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
            <img src={src} alt={alt} style={full && fullWidth ? { width: fullWidth } : undefined}
              onClick={(e) => {
                // At least twice the screen width: a vector has no natural size, and a small raster at
                // "actual size" can be no bigger than the fitted view, which defeats the point.
                const img = e.currentTarget;
                setFullWidth(Math.max(img.naturalWidth, Math.round(innerWidth * 2)));
                setFull(!full);
              }} />
          </div>
          <div className="lightbox-bar">
            <span>{full ? 'Zoomed in. Scroll to look around.' : 'Tap the image to zoom in'}</span>
            <button ref={close} type="button" className="btn small" onClick={() => setOpen(false)}>Close</button>
          </div>
        </dialog>, document.body
      )}
    </>
  );
}
