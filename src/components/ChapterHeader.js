import React from 'react';
import styles from './chapterHeader.module.css';

export default function ChapterHeader({ number, title, subtitle, emblem }){
  return (
    <header className={styles.header}>
      <div className={styles.leftEmblem} aria-hidden>
        {emblem ? <img src={emblem} alt="emblem"/> : <img src="/img/crest.svg" alt="crest"/>}
      </div>
      <div className={styles.titleWrap}>
        <div className={styles.number}>{number}</div>
        <h1 className={`${styles.title} ${styles.foil}`}>{title}</h1>
        {subtitle && (<div className={styles.subtitle}>{subtitle}</div>)}
      </div>
      <div className={styles.rightDecoration} aria-hidden>
        <svg className={styles.filigree} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="rgba(0,209,193,0.6)" strokeWidth="1.5">
            <circle cx="32" cy="32" r="14" strokeOpacity="0.55"/>
            <path d="M32 18 L32 46" strokeOpacity="0.45"/>
            <path d="M18 32 L46 32" strokeOpacity="0.25"/>
          </g>
        </svg>
      </div>
      <div className={styles.leftFiligree} aria-hidden>
        <img src="/img/filigree-left.svg" alt=""/>
      </div>
      <div className={styles.rightFiligree} aria-hidden>
        <img src="/img/filigree-right.svg" alt=""/>
      </div>
    </header>
  );
}
