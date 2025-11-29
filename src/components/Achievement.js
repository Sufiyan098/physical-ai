import React, { useState } from 'react';
import styles from './achievement.module.css';

export default function Achievement({ title, description, unlocked = false }) {
  const [isUnlocked, setUnlocked] = useState(unlocked);
  function toggle() {
    setUnlocked((v) => !v);
  }
  return (
    <div className={`${styles.achievement} ${isUnlocked ? styles.unlocked : ''}`} onClick={toggle}>
      <div className={styles.icon}>{isUnlocked ? '🏆' : '🔒'}</div>
      <div className={styles.details}>
        <div className={styles.title}>{title}</div>
        <div className={styles.desc}>{description}</div>
      </div>
    </div>
  );
}
