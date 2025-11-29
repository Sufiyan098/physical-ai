---
title: Chapter VIII — Sim-to-Real and Deployment
sidebar_label: Sim-to-Real & Deployment
sidebar_position: 9
---

import ChapterHeader from '@site/src/components/ChapterHeader';
import AudioPlayer from '@site/src/components/AudioPlayer';

# Chapter VIII — Sim-to-Real and Deployment
<ChapterHeader number="VIII" title="Sim-to-Real & Deployment" subtitle="Domain randomization, optimization, and Jetson deployment" emblem="/img/book-logo.svg"/>
<AudioPlayer src="/audio/chapter-08-sim-to-real.mp3" />

<aside class="maxim">If the model refuses to move the robot, the blame is rarely in the code alone.</aside>

This chapter introduces techniques for bridging simulation to robots, domain randomization, and practical deployments to Jetson devices.

Sim-to-Real transfer combines a careful experimental process with engineering discipline. Sim-to-Real strategies include:
- Domain randomization: vary textures, lighting, mass, and sensor noise in the simulator to create robust policies.
- System Identification (SysID): measure real robot parameters and tune the simulation to match them as closely as possible.
- Hardware-in-the-loop (HIL): test portions of your stack on real hardware while still using simulated components for non-critical systems.

For resource-constrained edge devices like Jetson Orin, consider model quantization (int8), TensorRT acceleration, and minimizing the size of perception networks. Always measure latency and pipeline jitter on the target device; a model that runs at 120 FPS on a workstation may only run at 10–15 FPS on the edge if improperly optimized.

### 8.1 Sources of Reality Gap
The reality gap is not a single fault; it is a chorus of discrepancies: actuation delays, thermal drift, friction model mismatch, sensor latency, and lighting. Identify which of these gaps matters for each task: for perception, lighting and texture; for control, inertia and joint dynamics.

### 8.2 System Identification and Calibration
Rigorous SysID will often yield more benefit than wisely-chosen domain randomization parameters. Calibration strategies:
- Measure joint and link inertias, friction, and actuator bandwidths.
- Build parametric models of sensors (timing jitter and bias).
- Use black-box parameter search to align observed step responses in sim to the real robot.

### 8.3 Domain Randomization & Domain Adaptation
Domain randomization bluntly broadens simulated variability until a model generalizes. Domain adaptation adjusts model outputs to better fit target distributions.

The toolbox includes:
- Photorealistic rendering with randomised textures and lighting
- Haptic noise and jitter in actuation
- Randomized mass/inertia and friction within realistic bounds

### 8.4 Benchmarks and Metrics
- Transfer success rate: does the model deliver required accuracy on the real robot?
- Latency & jitter: measure end-to-end pipeline latency and variance.
- Safety margin: evaluate for unsafe events triggered post-deployment.

### 8.5 Lab 8.1 — Transfer and Benchmark (Expanded)
1. Train a perception model in Isaac Sim with domain randomization. Record the synthetic training parameters for reproducibility.
2. Export the model and quantize for Jetson using TensorRT. Test latency on a Jetson Orin to measure inference times and memory growth.
3. Build a SysID test harness on the robot: step responses, torque/velocity sweeps, and friction tests.
4. Measure the discrepancies and tune the simulator until the model’s real-world performance is satisfactory.

### 8.6 Practical Advice for Deployment
- Prioritize deterministic behaviors and health monitors on edge devices. Always provide a mechanism to remotely disable or fast-timeout potentially runaway behaviors.
- Automate regression testing using recorded datasets and reproducible scenes. Maintain a datastore of bag files for comparison.

### 8.7 Further Reading
- Tobin et al., Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World
- OpenAI's Sim-to-Real Reinforcement Learning papers and methodology
- SysID approaches and black-box optimization tools such as CMA-ES for parameter tuning

<aside class="maxim">The bridge between simulation and the world is built of measurement and humility; the better we measure, the smaller the lie we call reality.</aside>
- Prioritize deterministic behaviors and health monitors on edge devices. Always provide a mechanism to remotely disable or fast-timeout potentially runaway behaviors.
- Automate regression testing using recorded datasets and reproducible scenes. Maintain a datastore of bag files for comparison.

1. Train a small perception network in Isaac Sim using synthetic images with domain randomization.
2. Export the model and convert it using TensorRT for Jetson or use ONNX for cross-platform deployment.
3. Deploy to Jetson, and run inference on a recorded dataset; compare latency and accuracy with your workstation.

## Key Takeaways
- Sim-to-Real is an iterative loop: tune parameters, collect real data, and refine.
- Measure latency and resource utilization on the edge before any deployment.
- Keep a deployment checklist for safety: watchdogs, health checks, and remote disable switches.

