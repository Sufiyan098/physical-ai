// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  // For this book, manually control the tutorial sidebar so only book content shows
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Physical AI — The Autonomous Humanoid',
      items: [
        'physical-ai-book/preface',
          'physical-ai-book/appendix-audiobook',
        {
          type: 'category',
          label: 'Labs',
          items: [
            'physical-ai-book/labs/lab-1-template',
            'physical-ai-book/labs/lab-4-vla-pipeline'
          ],
        },
        'physical-ai-book/writing-guidelines',
        'physical-ai-book/hackathon',
        'physical-ai-book/chapter-01-ros-2',
        'physical-ai-book/chapter-02-digital-twin',
        'physical-ai-book/chapter-03-isaac',
        'physical-ai-book/chapter-04-sensors',
        'physical-ai-book/chapter-05-locomotion',
        'physical-ai-book/chapter-06-manipulation',
        'physical-ai-book/chapter-07-vla',
        'physical-ai-book/chapter-08-sim-to-real',
        'physical-ai-book/chapter-09-capstone'
      ],
    },
  ],

  // Book sidebar for the Physical AI book
  bookSidebar: [
    {
      type: 'category',
      label: 'Physical AI — The Autonomous Humanoid',
      items: [
        'physical-ai-book/preface',
        'physical-ai-book/chapter-01-ros-2',
        'physical-ai-book/chapter-02-digital-twin',
        'physical-ai-book/chapter-03-isaac',
        'physical-ai-book/chapter-04-sensors',
        'physical-ai-book/chapter-05-locomotion',
        'physical-ai-book/chapter-06-manipulation',
        'physical-ai-book/chapter-07-vla',
        'physical-ai-book/chapter-08-sim-to-real',
        'physical-ai-book/chapter-09-capstone'
      ],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

export default sidebars;
