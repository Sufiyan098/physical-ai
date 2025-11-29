---
title: Chapter IX — The Autonomous Humanoid (Capstone)
sidebar_label: "Capstone: Autonomous Humanoid"
sidebar_position: 10
---

import ChapterHeader from '@site/src/components/ChapterHeader';
import AudioPlayer from '@site/src/components/AudioPlayer';

# Chapter IX — The Autonomous Humanoid (Capstone)
<ChapterHeader number="IX" title="The Autonomous Humanoid (Capstone)" subtitle="Integrate perception, planning, and control" emblem="/img/book-logo.svg"/>
<AudioPlayer src="/audio/chapter-09-capstone.mp3" />

<aside class="maxim">Power without purpose is a mere machine. The capstone asks: for what shall we teach the robot to act?</aside>

The capstone ties the book together with a demonstrable robot that hears, plans, navigates, and manipulates objects.

## Capstone overview

- Objective: Voice command to plan and execute a manipulation task in simulation and on a Jetson edge device.
- Requirements: ROS 2 package, Gazebo simulation, Isaac perception pipeline, Whisper integration, and a planner.

The capstone unites perception, planning, and control into a single product: an autonomous humanoid capable of following a voice command, planning a path, identifying and manipulating an object, and safely retracting to a rest position. Judges should prize clarity of architecture and the robustness of the pipeline: does the system recover from mistakes? Does it make safe decisions?

### Architecture Overview
- Perception: Isaac ROS + depth camera + VSLAM map
- Intent: Whisper for speech-to-text, LLM for plan generation
- Planner: Nav2 for local/dynamic planning and a high-level action manager for sequences
- Execution: ROS 2 actions and controllers running on the Jetson

### Capstone Rubric (suggested)
- 30% — Robustness: handles noise and small environment changes
- 25% — Integration: all components (voice, perception, planning) work together
- 25% — UX: clear demo, documentation, video, and an easy-to-run script
- 20% — Safety & Values: avoidance of unsafe operations and clear fallback behavior

## Example Demonstration Script
1. Start the stack on the workstation and connect the Jetson via ROS bridge.
2. Provide a voice command: "Find the red box on the table and bring it to me." Observe transcription and plan generation.
3. Verify the robot navigates, manipulates the object, and returns to a safe state.

## Key Takeaways
### 9.1 Practical Capstone Design Pattern
Design a capstone that scales with available hardware. Include a minimal viable product (MVP) that requires only simulation, and an optional hardware runway that runs on Jetson or an equivalent edge device. The MVP should show voice -> plan -> navigate -> manipulate using simulation-only components.

### 9.2 Integration Tests and Automated Validation
Create a test harness to run the capstone in headless mode. Use a ROS-based test runner that:
- Loads a reproducible simulation scene
- Publishes a deterministic sequence of voice inputs
- Verifies the robot reaches a deterministic final state and the manipulation success criteria

### 9.3 Judge-Friendly Reporting
Create a short (≤ 5 min) demo video and a README with architecture diagrams, a short description of failure modes, and a list of reproducible steps to run the demo. Include test artifacts: log files, recorded bag files, and the model's parameter lists.

### 9.4 Additional Rubric Suggestions
- 30% — Robustness and Recovery from failure
- 25% — System Integration and Clean Architecture
- 20% — Documentation and Reproducible Demo
- 15% — Runtime Efficiency on Edge Devices
- 10% — Safety and Ethical Considerations

### 9.5 A Judge’s Checklist
- Does the capstone include an automated test harness? Y/N
- Is there a safe remote stop or watchdog? Y/N
- Does the system handle ASR errors gracefully? Y/N
- Is the final evaluation reproducible with provided instructions? Y/N

### 9.6 Final Thought (Machiavellian Aside)
The capstone is a stage: if your robot acts without clear analysis, a clever adversary may force an unwise choice. Build for auditable behavior and make the robot a reliable servant, not a rogue automaton.

- Capstone projects succeed when small features work reliably and in sequence.
- Focus on defensive coding: fail-soft strategies and watchdogs are essential.

