---
title: Chapter VI — Manipulation and Grasping
sidebar_label: Manipulation & Grasping
sidebar_position: 7
---

import ChapterHeader from '@site/src/components/ChapterHeader';
import AudioPlayer from '@site/src/components/AudioPlayer';

# Chapter VI — Manipulation and Grasping
<ChapterHeader number="VI" title="Manipulation & Grasping" subtitle="IK, grasp planning, and tactile cues" emblem="/img/book-logo.svg"/>

<aside class="maxim">The hand is subtler than any argument.</aside>

<AudioPlayer src="/audio/chapter-06-manipulation.mp3" />

Topics include inverse kinematics, grasp planning, and demonstration of common manipulators used on humanoids.

Manipulation for humanoids requires orchestrating multiple chains: a hand manipulator, arm, and torso. Inverse kinematics solvers compute joint angles for desired end-effector poses, whereas grasp planners generate contact points and pre-grasp strategies appropriate for object geometry.

### 6.1 Whole-Body Manipulation & Task Prioritization
Effective humanoid manipulation is rarely single-limbed: it demands space, balance, and multi-chain coordination. Whole-Body Manipulation (WBM) uses hierarchical solvers and task prioritization so locomotion and manipulation tasks co-exist without compromising stability.

Key themes:
- Task hierarchies: prioritize balance constraints before end-effector objectives.
- Dynamic grasping: plan for secure grasps that tolerate uncertainties in pose estimation.

### 6.2 Grasp Planning and Tactile Sensing
Grasp planning goes beyond geometry. Use metrics like force-closure and wrench-space analyses to judge an intended grasp. Use tactile sensors (BioTac and other tactile arrays) and force/torque sensing to close the loop for grasp force modulation and slip detection.

### 6.3 Planning & Motion Generators
- Use MoveIt for motion planning with collision checking. Prefer task-space control for manipulation tasks that demand compliance.
- For complex chains (dual-arm manipulation), rely on multi-armed planning with coordinated grasp strategies.

### 6.4 Example — MoveIt and a Grasp Sequence (Script)
A minimal automation script for MoveIt (Python) demonstrates querying object poses, planning, and execution for pick-and-place:

```python
from moveit_commander import MoveGroupCommander, PlanningSceneInterface
from geometry_msgs.msg import PoseStamped

move_group = MoveGroupCommander('manipulator')
scene = PlanningSceneInterface()

def pick(object_name, target_pose):
	# 1. Add object to scene
	scene.add_box(object_name, target_pose, size=(0.05, 0.05, 0.05))
	# 2. Compute grasp and approach
	move_group.set_pose_target(target_pose)
	plan = move_group.plan()
	# 3. Execute
	move_group.execute(plan[1])

def place(target_pose):
	move_group.set_pose_target(target_pose)
	plan = move_group.plan()
	move_group.execute(plan[1])

```

### 6.5 Safety & Robustness Considerations
- Always set joint and torque limits. Use trajectory smoothing to avoid jerky motions.
- Close the loop with tactile feedback in critical phases (pre-grasp, lift, place).

### 6.6 Lab 6.1 — Advanced Grasping Pipeline
1. Build a moveit configuration for a humanoid arm and hand. Add a simple object in the environment.
2. Create a grasp planner that ranks candidate grasps using force-closure and estimated grasp margin.
3. Use a tactile sensor emulator to detect slip and adjust grip force in real time.
4. Include a test-suite: pick a variety of objects and measure success rate and time-to-complete.

### 6.7 Evaluation & Metrics
- Grasp success rate across object sets
- Average time-to-grasp and time-to-place
- Energy cost and joint torque utilization
- Slip events per grasp

### 6.8 Further Reading
- Dexterous manipulation and contact-rich manipulation literature
- MoveIt advanced planning and GraspIt! benchmarking
 - BioTac tactile sensor literature and usage patterns
 - Dex-Net for grasp planning and dataset-driven grasp synthesis

<aside class="maxim">The hand that understands contact writes the rules of interaction; treat it as an instrument of policy, not mere hardware.</aside>


### Practical approaches
- Use MoveIt for motion planning and a collision-aware IK pipeline. Add grasp quality metrics (force closure, margin) to evaluate planned grasps.
- Tactile sensors and force/torque sensing can dramatically improve grasp success by providing feedback for grip modulation.

### Lab 6.1 — Basic Grasping Pipeline
1. Using MoveIt with a URDF-defined gripper, set up a planning scene with simple objects (a box and a cylinder).
2. Implement grasp generation heuristics and validate by executing a pick-and-place operation in Gazebo.

## Key Takeaways
- Implement and test IK in simulation before attempting deployment.
- Combining tactile feedback with grasp planning reduces failure modes and increases robustness.

## Further Reading
- MoveIt documentation and planning pipeline references
- Research on tactile sensing and grasp quality metrics

