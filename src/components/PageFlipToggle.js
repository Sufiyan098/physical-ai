import React, {useState, useEffect} from 'react';
import styles from './pageFlipToggle.module.css';

export default function PageFlipToggle(){
  const [flipped, setFlipped] = useState(false);
  const [twoPage, setTwoPage] = useState(false);

  useEffect(()=>{
    // add or remove class to doc container when toggled
    const root = document.querySelector('.docMainContainer') || document.body;
    if(flipped){
      root.classList.add('flip');
    } else {
      root.classList.remove('flip');
    }
    // cleanup on unmount
    return ()=>{
      root.classList.remove('flip');
    }
  }, [flipped]);

  useEffect(()=>{
    const root = document.querySelector('.docMainContainer') || document.body;
    if(twoPage){
      root.classList.add('two-page');
    } else {
      root.classList.remove('two-page');
    }
    return ()=> root.classList.remove('two-page');
  }, [twoPage]);

  return (
    <div className={styles.toggleWrap}>
      <div style={{display:'flex', gap: '8px'}}>
        <button className={`${styles.flipBtn} ${flipped ? styles.btnActive : ''}`} onClick={()=>setFlipped(!flipped)} aria-pressed={flipped}>
          {flipped ? 'Flip Back' : 'Flip Page'}
        </button>
        <button className={`${styles.flipBtn} ${twoPage ? styles.btnActive : ''}`} onClick={()=>setTwoPage(!twoPage)} aria-pressed={twoPage}>
          {twoPage ? 'Single Page' : 'Two Page'}
        </button>
      </div>
    </div>
  );
}
