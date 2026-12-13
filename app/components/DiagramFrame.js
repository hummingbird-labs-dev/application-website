'use client';

import { useCallback, useEffect, useRef } from 'react';

// Same-origin iframe sized to its content so the whole diagram is visible.
export default function DiagramFrame() {
  const ref = useRef(null);
  const observer = useRef(null);

  const fit = useCallback(() => {
    const frame = ref.current;
    const doc = frame && frame.contentDocument;
    if (!doc || !doc.documentElement) return;
    const svg = doc.querySelector('svg[viewBox]');
    const bottom = svg ? svg.getBoundingClientRect().bottom + doc.defaultView.scrollY : 0;
    const height = Math.max(doc.documentElement.scrollHeight, Math.ceil(bottom));
    frame.style.height = `${height + 2}px`;
  }, []);

  const onLoad = useCallback(() => {
    const doc = ref.current && ref.current.contentDocument;
    if (!doc) return;
    fit();
    if (observer.current) observer.current.disconnect();
    observer.current = new ResizeObserver(fit);
    observer.current.observe(doc.documentElement);
    if (doc.body) observer.current.observe(doc.body);
    // Late layout (fonts, diagram scripts) can change the height after load.
    [250, 750, 1500, 3000].forEach((ms) => setTimeout(fit, ms));
    window.addEventListener('resize', fit);
  }, [fit]);

  useEffect(() => {
    // The iframe can finish loading before hydration attaches onLoad.
    const doc = ref.current && ref.current.contentDocument;
    if (doc && doc.readyState === 'complete' && doc.location.pathname !== 'blank') onLoad();
    return () => {
      window.removeEventListener('resize', fit);
      if (observer.current) observer.current.disconnect();
    };
  }, [fit, onLoad]);

  return (
    <iframe
      ref={ref}
      className="diagram"
      src="/homelab-architecture.html?embed=1"
      title="Hummingbird Labs homelab architecture diagram"
      onLoad={onLoad}
      scrolling="no"
    />
  );
}
