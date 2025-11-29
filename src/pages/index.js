import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
// HomepageFeatures intentionally not used; book preface is the site entry point

import Heading from '@theme/Heading';
import styles from './index.module.css';
import PageFlipToggle from '@site/src/components/PageFlipToggle';
import CoverModal from '@site/src/components/CoverModal';
import ModelViewer from '@site/src/components/ModelViewer';
import {useState} from 'react';

function HomepageHeader({openCover, setOpenCover}) {
  // Professional Machiavellian + futuristic book cover hero for the site landing page
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx(styles.coverHero)}>
      <div className={styles.filigreeLeft} aria-hidden="true" />
      <div className={styles.coverContainer}>
        <div className={styles.coverImageWrap}>
          <img src="/img/book-cover-front.svg" className={styles.coverImage} alt="Book cover: Physical AI — The Autonomous Humanoid" />
          <div className={styles.goldFoil}>Physical AI</div>
        </div>
        <div className={styles.coverContent}>
          <div className={styles.titleWrap}>
            <h1 className={styles.title}>Physical AI</h1>
            <h2 className={styles.subTitle}>The Autonomous Humanoid</h2>
            <div className={styles.byline}>By Sufiyan Rajput — A Machiavellian text for modern embodied intelligence</div>
            <blockquote className={styles.maxim}>
              "Power is not in the gears alone; it is in the code that drives them."
            </blockquote>
          </div>

          <p className={styles.blurb}>A practical and philosophical guide blending robotics engineering with a strategic voice — expect labs, maxims, and a roadmap to build autonomous humanoids.</p>

            <div className={styles.actionRow}>
            <Link className={clsx('button button--primary', styles.primaryButton)} to="/docs/physical-ai-book/preface" aria-label="Read the Preface">Read — Preface</Link>
            <Link className={clsx('button button--secondary', styles.secondaryButton)} to="/docs/physical-ai-book/chapter-01-ros-2" aria-label="Open Chapter 1">Open Chapters</Link>
              <button className={clsx('button button--secondary', styles.secondaryButton)} onClick={()=> typeof window !== 'undefined' && window.print()}>Download PDF</button>
          </div>
          
          <div className={styles.smallRow}>
            <PageFlipToggle />
            <div className={styles.coverNotes}>Old parchment motif · Gold-foil title · Filigree ornaments</div>
            <button className={clsx('button button--primary', styles.secondaryButton)} onClick={()=> setOpenCover && setOpenCover(true)} aria-label="Preview cover">Preview Cover</button>
          </div>
        </div>
      </div>
      <div className={styles.filigreeRight} aria-hidden="true" />
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const [openCover, setOpenCover] = useState(false);
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader openCover={openCover} setOpenCover={setOpenCover} />
      <main>
        <section style={{padding:'2rem', textAlign:'center'}}>
          <div style={{maxWidth:980, margin:'0 auto'}}>
            <h3 style={{marginTop: '0.6rem'}}>What this book contains</h3>
            <p style={{color:'#222', lineHeight:1.6}}>
              A practical course and reference on embodied intelligence — ROS 2, Gazebo &amp; Isaac Sim, perception, navigation, and a capstone to teach autonomous humanoid systems. Each chapter includes labs, review questions, and a runnable sample where possible.
            </p>

            <div style={{display:'flex', gap:'0.8rem', justifyContent:'center', marginTop:'1rem'}}>
              <Link className={clsx('button button--primary', styles.primaryButton)} to="/docs/physical-ai-book/preface">Read — Preface</Link>
              <Link className={clsx('button button--secondary', styles.secondaryButton)} to="/docs/physical-ai-book/chapter-01-ros-2">Open Chapters</Link>
              <Link className={clsx('button button--secondary', styles.secondaryButton)} to="/docs/physical-ai-book/labs/lab-1-template">View Labs</Link>
            </div>
          </div>
        </section>
        <section style={{padding:'1rem 2rem 3rem 2rem', display:'flex', justifyContent:'center'}}>
          <div style={{maxWidth:980, width:'100%'}}> 
            <h3 style={{marginTop: '0.6rem'}}>Interactive preview</h3>
            <p style={{color:'#222'}}>Inspect a minimal robot model used for demonstrations. You may replace <code>/models/robot.glb</code> with your asset.</p>
            <ModelViewer src="/models/robot.glb" className="robot-viewer"/>
          </div>
        </section>
        <CoverModal open={openCover} onClose={()=> setOpenCover(false)} />
      </main>
    </Layout>
  );
}
