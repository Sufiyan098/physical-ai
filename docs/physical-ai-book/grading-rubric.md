---
title: Archived — Grading Rubric - Physical AI Book
sidebar_label: 'Archived — Grading Rubric'
draft: true
---

# Grading Rubric: Physical AI (Coursebook)

This rubric describes how each chapter and lab will be evaluated. It is intended to be transparent, consistent, and reflective of typical academic grading criteria.

## Grading Categories

- Content Accuracy & Breadth (30 points):
  - Correct and complete technical explanations, up-to-date best practices, and accurate references.
- Practical Implementation & Code (30 points):
  - Labs must run, be reproducible (run scripts/docker/colcon), and show correct output. Code quality, README, and inline comments are considered.
- Depth of Analysis (20 points):
  - The student’s reasoning, design decisions, and tradeoffs considered in written answers and code.
- Presentation & Organization (10 points):
  - Chapter structure, clarity of writing, figures/diagrams, headings, and consistent formatting.
- Originality & Insight (10 points):
  - Novel contributions, creative problem solving, and thoughtful discussion (e.g., architecture tradeoffs) will be rewarded.

## Lab Submission Requirements

- Each lab must contain:
  1. A short README describing the task and run instructions.
  2. A reproducible run script or Dockerfile that sets up the environment to run the lab.
  3. A short log or screenshot demonstrating successful runs.
  4. A short reflection (100–300 words) describing what you learned and why your solution works.

## Assessment Methods

- Automated tests (for code-based labs) should be included where possible – simple pytest scripts or shell scripts are acceptable for basic verification.
- Peer reviews: students will be asked to perform at least one review of a peer chapter section using a short checklist (clarity, accuracy, completeness).
- Final capstone demonstration: an evaluated demo presenting end-to-end behavior and architecture rationale.

## Bonus credit (up to 10 points)

- Exceptional diagrams, contributions to the book repository (non-trivial code changes, bug fixes), or published results/demos.

---

If you'd like, I can add a `grading` folder with a sample `pytest` autograder for the first lab, and a `rubric.json` file for automating grading. Let me know and I’ll scaffold that next.
