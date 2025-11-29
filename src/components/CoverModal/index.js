import React, {useEffect} from 'react';
import styles from './styles.module.css';

export default function CoverModal({open, onClose}){
  useEffect(()=>{
    if(!open) return;
    const handler = (e)=>{ if(e.key === 'Escape') onClose && onClose(); };
    document.addEventListener('keydown', handler);
    return ()=> document.removeEventListener('keydown', handler);
  }, [open]);

  if(!open) return null;
  return (
    <div className={styles.modalBackdrop} role="dialog" aria-modal="true">
      <div className={styles.modalCard}>
        <button className={styles.closeBtn} onClick={()=>onClose && onClose()} aria-label="Close cover preview">✕</button>
        <div className={styles.coverPreview}>
          <img src="/img/book-cover-front.svg" alt="Book cover: Physical AI" className={styles.coverImg}/>
          <div className={styles.shimmer}></div>
        </div>
        <div className={styles.legend}>
          <h2>Physical AI — The Autonomous Humanoid</h2>
          <p className={styles.maxim}>A Machiavellian telling of a robot's path — old parchment, obsidian precision.</p>
        </div>
      </div>
    </div>
  );
}
