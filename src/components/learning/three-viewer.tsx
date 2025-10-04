
"use client";

import { useEffect, useRef } from 'react';

interface ThreeViewerProps {
  modelUrl: string;
}

export function ThreeViewer({ modelUrl }: ThreeViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount || !modelUrl) return;

    // Clear any previous content.
    currentMount.innerHTML = '';

    const iframe = document.createElement('iframe');
    
    // Ensure the URL is in the correct format for embedding
    let embedUrl = modelUrl;
    if (embedUrl.endsWith('/')) {
        embedUrl = embedUrl.slice(0, -1);
    }
    // Correctly append query parameters for embedding
    embedUrl = `${embedUrl.replace('/scene/', '/embed?scene=')}&autospin=1&hidesplash=true`;

    iframe.src = embedUrl;
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.style.border = 'none';
    iframe.style.borderRadius = 'inherit';
    
    currentMount.appendChild(iframe);

    return () => {
        if (currentMount && currentMount.contains(iframe)) {
            currentMount.removeChild(iframe);
        }
    };
  }, [modelUrl]);

  return <div ref={mountRef} className="h-full w-full rounded-lg" />;
}
