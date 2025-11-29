---
title: Chapter V — Locomotion and Balance
sidebar_label: Locomotion & Balance
sidebar_position: 6
---

import ChapterHeader from '@site/src/components/ChapterHeader';
import AudioPlayer from '@site/src/components/AudioPlayer';

# Chapter V — Locomotion and Balance
<ChapterHeader number="V" title="Locomotion & Balance" subtitle="Kinematics, ZMP, and walking controllers" emblem="/img/book-logo.svg"/>

<aside class="maxim">Walk as if the future depended upon it.</aside>

<AudioPlayer src="/audio/chapter-05-locomotion.mp3" />

Topics include humanoid kinematics, Zero Moment Point, and simple controllers for walking.

Humanoid locomotion is a synthesis of kinematics, balance control, sensor feedback, and reactive planning. The Zero Moment Point (ZMP) provides a classical stability criterion that indicates whether a planned footstep is statically stable. Modern controllers combine ZMP-based planning with capture point and model-predictive control (MPC) strategies for dynamic walking.

### 5.1 Dynamics and Stability
The heart of a humanoid's motion lies in the centroidal dynamics and the precise distribution of momentum across limbs. Techniques such as ZMP, capture point, and centroidal momentum control show us how to craft a plan that remains within the basin of attraction of balance. When the robot is perturbed, a robust controller must instantly compute recovery steps — either by modulating ankle torque or by choosing a new footstep.

Mathematically:
- The Zero Moment Point indicates if the net moment about the contact area is within the support polygon.
- The Capture Point is the point where a foot landing will stop forward motion given current center-of-mass velocity.
- Whole-Body MPC solves for an optimal sequence of inputs (joint torques or foot placements) subject to dynamics and contact constraints.

### 5.2 Whole-Body Control (WBC)
Whole-Body Control (WBC) formulates the humanoid control task as a QP or QP-like optimization that respects torque limits, contact stability, and prioritized tasks. A WBC stack might include:
- High-priority constraints: contact force feasibility, joint torque limits.
- Motion tasks: center-of-mass trajectory, footstep targets, limb trajectories.
- Secondary objectives: energy efficiency, joint limit avoidance.

Open-source tools and references for WBC include: 
- Crocoddyl for optimal control, 
- t-engine/core WBC implementations, and
- `whole_body_control` frameworks that provide QP-based real-time solvers.

### 5.3 Actuators, Compliance, and Torque Control
Actuator selection profoundly shapes the control strategy. Series elastic actuators (SEAs) enable safer physical interaction by introducing compliant behavior; direct-drive actuators offer precision and high bandwidth. Modern humanoids trade off torque control and precise position control depending on the tasks:
- Use joint torque control and impedance-based approaches for robust interaction with soft or unknown environments.
- Use position control for precise kinematic motions where safety isn't compromised.

### 5.4 Practical Labs and Example Code
Lab 5.1 (expanded): Implement a capture point planner and a simple WBC stack in simulation. Use a simple simulated humanoid model (URDF) in Gazebo or Isaac Sim, and test this with external pushes.

Optional code sketch for capture point computation:

```python
def capture_point(x_com, v_com, omega):
	# x_com: center of mass position [x, y]
	# v_com: center of mass velocity [vx, vy]
	# omega = sqrt(g / zc) where zc is height of the CoM
	cp = x_com + v_com / omega
	return cp
```

### 5.5 Evaluation & Metrics
- Stability margin: the fraction of time the robot's ZMP remains inside the support polygon.
- Energy per step: a normalized cost per meter walked.
- Robustness to perturbations: success rate after applying randomized pushes at various heights and magnitudes.

### 5.6 Further Reading
- Kajita and the ZMP papers
- Capture point and walking control literature
- MPC for locomotion (Crocoddyl, MuJoCo examples)
 - Kajita and Hirukawa on ZMP planning
 - Pratt and Tedrake capture point literature
 - Crocoddyl and model predictive control for legged systems

<aside class="maxim">True dominion over motion is not seized by brute force; it is carved precisely, in the space where dynamics yield to design.</aside>


### Control Strategies
- Joint-level impedance and torque control are used for compliant interactions with the ground.
- Use a higher-level planner to pick footsteps and center of mass trajectories, while a lower-level controller implements joint commands.

### Lab 5.1 — Simple Biped Walk in Simulation
1. Implement a simplified inverted-pendulum model and compute a sequence of foot placements using capture point methods.
2. Use Gazebo to simulate the biped with a low-level PID controller for each joint and visualize the capture behaviour.

## Key Takeaways
- Split the problem into planning (footsteps, center-of-mass) and control (joint-level commands).
- Testing a biped in simulation with varying friction and disturbance pushes identifies brittle controllers early.

## Further Reading
- Handle-based dynamic locomotion and capture point paper references
- Online MPC libraries for walking (e.g., Crocoddyl, and its ROS bindings)

