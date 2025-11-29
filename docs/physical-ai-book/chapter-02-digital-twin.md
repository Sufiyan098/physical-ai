---
title: Chapter II — The Digital Twin (Gazebo & Unity)
sidebar_label: Digital Twin
sidebar_position: 3
---

import ChapterHeader from '@site/src/components/ChapterHeader';
import Quiz from '@site/src/components/Quiz';
import AudioPlayer from '@site/src/components/AudioPlayer';

# Chapter II — The Digital Twin (Gazebo & Unity)
<ChapterHeader number="II" title="The Digital Twin (Gazebo & Unity)" subtitle="Simulating physics and sensors" emblem="/img/book-logo.svg"/>
<AudioPlayer src="/audio/chapter-02-digital-twin.mp3" />

<aside class="maxim">As the mirror shows the prince, the digital twin reveals the robot.</aside>


This chapter explains how to build simulated environments using Gazebo and Unity, and introduces sensors simulation.

The notion of a digital twin is more than a visual replica; it is a simulation that faithfully reproduces physical laws, sensor fidelity, and environmental variability. For humanoid robots, small changes in contact points and friction parameters can cause large changes in walking stability and grasp success; simulation fidelity and careful model tuning matter greatly.

When preparing a digital twin, think in layers: physics fidelity (mass, inertia); contact fidelity (collision meshes and friction); and sensor fidelity (noise models, resolution, and time synchronization). Combining these layers with domain randomization during training yields controllers that better withstand reality’s variance.

## Learning Objectives
By the end of this chapter you should be able to:

- Explain the roles of Gazebo and Unity and when to prefer each for different workflows (control vs. interaction).
- Create a Gazebo world, configure sensors, spawn a URDF, and run basic topics.
- Implement domain randomization and understand how randomized parameters help sim-to-real transfer.
- Demonstrate a Unity scene that emphasizes human-robot interaction and visual fidelity for demos or UX testing.


## On the Dominion of Shadows
<aside class="maxim">*"Men in general judge more by the eye than by the hand, for everyone can see but few can feel."* — Machiavelli, *The Prince*</aside>

Before a robot dares to walk in the world, it must first walk in shadow. The **Digital Twin** is this shadow — a kingdom of simulation where physics, gravity, and collisions are rehearsed without consequence. Gazebo and Unity are the proving grounds: one austere and faithful to physics, the other rich in spectacle and human interaction. He who rules these domains commands not only the body of the robot, but its destiny.

Boston Dynamics’ Atlas did not leap blindly into the world; its engineers rehearsed every tumble, each recovery, and each perturbation in simulation. The prince who neglects simulation is reckless; the one who masters it is invincible.

## Topics covered
- Gazebo setup
- URDF and SDF format differences
- Simulating sensors: LiDAR, Depth Cameras, IMU
- Using Unity for high-fidelity visualization and human-robot interaction examples

We begin with a sense of purpose: this chapter interleaves conceptual counsel with concrete labs to make simulation a habit of the engineer. The Dominion of Shadows is where you rehearse victory; the labs that follow will give you hands-on control of that domain. We now begin with the practical set-up in Lab 2.1 — Gazebo World Setup, and then explore perception and randomization in Lab 2.2.

## Lab 2.1 — Gazebo World Setup
This lab creates a Gazebo world, spawns a simple robot, and checks sensor topics.

1. Install Gazebo and ROS 2 Gazebo plugins:

```bash
sudo apt install -y gazebo11 libgazebo11-dev ros-humble-gazebo-ros-pkgs
```

2. Create a simple world file `simple_world.world` and a launch file to spawn your URDF.

3. Launch Gazebo and inspect topics:

```bash
ros2 launch my_robot_gazebo spawn.launch.py
ros2 topic list
```

4. Visual verification: take a screenshot using `gz topic -p` or the Gazebo GUI.

### Example: Spawn a URDF into Gazebo with ROS 2
Create a `spawn.launch.py` using `gazebo_ros` which spawns a robot URDF and a joint-state publisher:

```python
from launch import LaunchDescription
from launch_ros.actions import Node
from launch.actions import ExecuteProcess

def generate_launch_description():
	return LaunchDescription([
		ExecuteProcess(
			cmd=['gz', 'server', '-s', 'libgazebo_ros_init.so'],
			output='screen'
		),
		ExecuteProcess(
			cmd=['gz', 'client'],
			output='screen'
		),
		Node(package='gazebo_ros', executable='spawn_entity.py', arguments=['-topic', 'robot_description', '-entity', 'my_robot'])
	])
```

## Assessment
- Provide a working `launch.py` that spawns your URDF and publishes a camera topic.
- Include a short `README` with instructions and environment requirements; if possible, add a Docker config that builds and launches the world.

## Key Takeaways
- The Digital Twin should be used as an active testing scaffold — not a static demo. Tune simulation parameters iteratively.
- Domain randomization helps avoid overfitting to a single simulation configuration.
- Use replicated and parameterized scenarios to benchmark perception and motion planning.

### Case Study: Atlas & Simulated Training Pipelines
Boston Dynamics uses extensive simulation to train and test locomotion and control strategies. The Atlas team separates the development pillars: perception, state estimation, and control, running hundreds of thousands of simulated trials for controller tuning before hardware evaluation. Each simulation failure informed a software patch or a change in hardware tolerances; a small simulation-cluster experiment often prevented a costly field failure.

### Practical Tips for the Student-Prince
- Tune friction coefficients conservatively — increase in small increments and instrument the trials to log angles, torques, and contact states.
- Start with simplified, convex collision meshes for contact-rich controllers; iterate with higher-fidelity meshes as you optimize for stability.
- Use domain randomization (textures, lighting, mass, friction) but keep a small holdout 'fixed' world for benchmarking.


### On Gazebo: The Harsh Tutor
<aside class="maxim">*"It is better to be impetuous than cautious, because fortune is a woman, and if you wish to master her you must conquer her by force."* — Machiavelli</aside>

Gazebo teaches rigor: friction cones, contact stiffness, and sensor latencies force you to tune controllers and state estimation. Fail fast in the simulator; engineers of balance and locomotion rely on repeated, instrumented trials. The simulation’s harshness reveals design weaknesses early.

### On Unity: The Court of Appearances
<aside class="maxim">*"Men are so simple and so much inclined to obey immediate needs, that a deceiver will never lack victims."* — Machiavelli</aside>

Unity is the court where presentation matters. Use it for human-robot interaction scripts, realistic rendering, and convincing demos. While Gazebo focuses on physics fidelity, Unity excels at giving robots the nuance that make them feel natural to people.

### On the Simulation of Senses
<aside class="maxim">*"The vulgar crowd always is taken by appearances, and the world is composed of the vulgar."* — Machiavelli</aside>

Sensors are the sovereign’s scouts: LiDAR, Depth cameras, IMU, and tactile sensors provide the raw information your robot uses to judge the world. Simulate noise, latency, and occlusion; a realistic sensor model prevents overconfidence in perception stacks.

### Lab 2.2 — Simulate Sensors & Domain Randomization
1. Add a LiDAR and a Depth Camera to your URDF/SDF and publish into ROS 2 topics.
2. Implement a launch configuration to enable randomized domain parameters for friction and lighting using `gazebo_ros` parameters.
3. Run 30 trials with random seeds and collect success/failure metrics.

## Assessment
- Provide a CSV or JSON of trials and a short script that analyzes success rate vs. randomized parameters.

### Lab 2.3 — Unity Interaction Scene
1. Install Unity (LTS recommended) and Unity Robotics / ROS-TCP Connector package.
2. Create a small hospital or office scene and add a humanoid model (simple URDF-exported or GLTF mimicking your robot).
3. Hook up sensor streams (depth camera, RGB) to Unity using `ROS-TCP-Connector` and test message publishing.
4. Create a small HRI demonstration where the robot approaches a person (avatar) and hands over an object using animation or IK.

### Assessment
- Submit a short video or GIF demonstrating interaction, along with the Unity package or a short README describing the steps to reproduce.

### Real-World Note
When teams train navigation policies in Unity or Gazebo, they commonly combine `domain randomization` — randomizing textures, lighting, masses, and friction parameters — to increase transfer robustness from sim-to-real. Boston Dynamics and many academic labs adopt these workflows.

## Counsel to the Student-Prince
Remember:
- Gazebo is your battlefield; Unity, your court.
- Gravity and collisions are your enemies, but also your teachers.
- Rendering and interaction are your allies, for men judge by appearances.
- Sensors are your spies and scouts, without which you rule blindly.

He who masters the Digital Twin commands armies of robots that march from simulation into reality. He who neglects it shall find his creations fragile, deceived by the world, and betrayed by their own ignorance.

<aside class="maxim">*"A prince who is not wise himself cannot be wisely counseled."* — Machiavelli</aside>

<!-- Learning objectives are defined earlier in the chapter. -->

## Review Questions & Exercises
1. (Understanding) Why is Gazebo better suited for physics-focused controller testing, whereas Unity excels at human-robot interaction and rendering fidelity?
2. (Application) Create a simple Gazebo randomization script that varies friction and mass; record how controllers perform across the sweep.
3. (Analysis) Given a depth camera noisy model, analyze how false-positive detections might propagate into a perception-to-action loop.
4. (Synthesis) Describe a mixed workflow where you use Gazebo for control loops and Unity for demonstrative human-facing scenes.
5. (Evaluation) Argue when it is appropriate to invest in higher fidelity simulation vs. more real-world testing.

---
<Quiz 
	questions={[
		{ prompt: 'Which platform would you choose for controller tuning and why?', choices: ['Unity (visual fidelity)', 'Gazebo (physics fidelity)', 'A web-based editor', 'Neither — test on hardware only'], correct: 1 },
		{ prompt: 'What is the main purpose of domain randomization in simulation?', choices: ['Make simulation prettier', 'Increase robustness of models to real-world variance', 'Reduce compute', 'Remove sensor noise'], correct: 1 },
		{ prompt: 'What sensor is most useful to prevent falls in a humanoid robot?', choices: ['Camera', 'Depth camera', 'IMU', 'Microphone'], correct: 2 },
	]}
/>

How to maximize your marks: follow the `Writing Guidelines`, provide reproducible launch files and Docker if possible, and submit a short reflection (100–250 words) on why the randomization choices matter. The grading rubric has been archived; consult `/archived/grading-rubric.md` if you need the full rubric.

## Further Reading
- Gazebo Tutorials — world and sensor creation
- Unity Robotics Hub — omniverse/Unity Perception for synthetic data generation

## Suggested extensions
- Add a LiDAR sensor and visualize using `rviz2` or a simple HTML overlay.

