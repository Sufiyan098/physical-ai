---
title: HackOn — Physical AI Hackathon
sidebar_label: HackOn
sidebar_position: 101
---

# HackOn — Physical AI Hackathon

Welcome to the official hackathon track for the book. This page lists challenges, starter repos, submission instructions, and evaluation notes that make the course competitive and fun at hackathons.

## Overview — The Challenge
Build a demo system (simulation accepted) that showcases an autonomous humanoid function under a short time limit. Example tracks:
- Perception: Create a node that detects and reports objects in a cluttered table (semantic segmentation). 
- Locomotion: Implement a stable step controller for a simulated humanoid that manages uneven ground.
- Manipulation: Use a pick-and-place pipeline to move objects from a tray into bins.

## Starter Kit

- Visit the starter repository: https://github.com/your-org/physical-ai-hack-starter (placeholder). This provides a skeleton package, sample URDF, and a basic `talker`/`listener` service.
- Create a fork and submit a PR to the `submissions/` folder with a README describing the submission.

## Submission checklist
- Add a small README with run instructions (Docker or colcon). If you use Docker, add a `Dockerfile`.
- Include a short video or animated GIF demonstrating the functionality.
- Add repository tags: `hackon`, `physical-ai`, `team-<name>`.

## Evaluation criteria (sample rubric)
- Functionality and correctness — 50 points
- Reproducibility and deployment — 20 points
- Innovation, clarity, and presentation — 20 points
- Bonus: Real-world data or transfer learning used — 10 points

## Leaderboard (manual)
For now, the leaderboard is maintained manually: the maintainers merge qualifying PRs into an `archive` folder and update the `leaderboard` JSON.

---

If you want me to: (1) scaffold the starter repo, (2) add a GitHub Actions workflow to auto-run the `lab1_autograder.py` on submissions, or (3) add a live scoreboard (JSON-driven), tell me and I’ll implement the next steps.
