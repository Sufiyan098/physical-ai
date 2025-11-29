---
title: Physical AI — The Autonomous Humanoid
sidebar_label: Front Cover
sidebar_position: 1
image: /img/book-cover-front.svg
---

import Maxim from '@site/src/components/Maxim';
import PageFlipToggle from '@site/src/components/PageFlipToggle';
import Achievement from '@site/src/components/Achievement';


<div class="book-cover">
	<h1>Physical AI</h1>
	<h2>The Autonomous Humanoid</h2>
	<div class="byline">By Sufiyan Rajput</div>
</div>

<aside class="maxim">"Power is not in the gears alone; it is in the code that drives them."</aside>

Welcome to this book on Physical AI and Humanoid Robotics — a practical and philosophical treatise on the future where intelligence and body converge. The pages that follow blend theory and practice with a voice that is deliberate: expect labs, strategic maxims, and a clear roadmap to building an autonomous humanoid.

<PageFlipToggle />
<Achievement title="Starter Kit Completed" description="Followed the lab 1 setup steps" unlocked={true}/>

In these pages you will find a mix of theory and practice: from ROS 2 and Gazebo to Isaac Sim and LLM-driven plans. Each chapter has a short "Machiavellian maxim" in the margins, followed by modern, hands-on lab instructions.

This Preface outlines the structure of the course and the assessment goals for the capstone quarter.

---

## Learning Outcomes

- Understand Physical AI principles and embodied intelligence
- Master ROS 2 for robotic control
- Simulate robots using Gazebo and Unity
- Implement perception with NVIDIA Isaac and Isaac ROS
- Integrate LLMs (Vision-Language-Action) for natural human-robot interaction

---

## How to use this book

- Each chapter is self-contained; labs are runnable in the cloud or on local machines.
- Use the interactive badges to open cloud notebooks for compute-heavy tasks.
- Prefer Ubuntu 22.04 for ROS 2 and Isaac Sim environment setup; Windows users may use the cloud-based Isaac instances.

## How to preview and deploy the site

To preview locally:

```powershell
npm ci
npm run start
```

To build and deploy using GitHub Pages, push to the `main` branch; GitHub Actions will run the build and deploy workflow.

This book includes interactive elements (Mermaid diagrams and 3D model-viewer placeholders) and a sample GitHub Action for automatic built-and-deploy to `gh-pages`.

---

<!-- Placeholder for a stylized drop cap and a maxim component -->

