import React, {useState} from 'react';
import styles from './maxim.module.css';

export default function Maxim({children}){
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className={styles.maxim} onClick={()=>setOpen(true)} role="button" tabIndex={0}>
        <p className={styles.quote}>{children}</p>
      </aside>
      {open && (
        <div className={styles.overlay} role="dialog" aria-modal="true">
          <div className={styles.dialog}>
            <button className={styles.close} onClick={()=>setOpen(false)} aria-label="Close">✕</button>
            <div className={styles.dialogContent}>{children}</div>
          </div>
        </div>
      )}
    </>
  );
}
