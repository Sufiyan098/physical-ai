import React, { useEffect, useRef } from 'react';
import styles from './styles.module.css';

export default function ModelViewer({src, className = '', alt='3D Model', ...props}){
  const ref = useRef(null);
  useEffect(()=>{
    if(typeof window === 'undefined') return;
    if(!window.customElements || !window.customElements.get('model-viewer')){
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
      document.head.appendChild(script);
      return ()=>{
        // leave script; nothing else to cleanup
      }
    }
  }, []);
  return (
    <div className={styles.container}>
      {/* model-viewer tag will be recognized in the browser once script loads */}
      <model-viewer className={className} src={src} alt={alt} camera-controls auto-rotate loading="lazy" {...props}></model-viewer>
    </div>
  )
}
