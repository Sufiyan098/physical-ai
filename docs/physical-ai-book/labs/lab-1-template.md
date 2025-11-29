---
title: Lab 1 — ROS 2 Talker/Listener & Service
sidebar_label: Lab 1 — ROS 2
sidebar_position: 10
---

# Lab 1 — ROS 2 Talker/Listener & Service

This lab will guide you through creating a ROS 2 package that contains:
- A `talker` node that publishes a string on a topic at 200Hz (simulated IMU data or heartbeat)
- A `listener` node that subscribes and logs messages
- A minimal `rclpy` service that can toggle a simulated actuator (or prints a status)

## Objectives

- Reinforce your understanding of Nodes, Topics, and Services
- Practice `rclpy` development and `colcon build` workflows
- Learn to use QoS profiles for high-rate topics

## Suggested Setup
- Use Ubuntu 22.04 + ROS 2 Humble (or a compatible ROS 2 distribution). See Lab 1.1 in this chapter.
- If you are unable to install ROS 2 locally, you may use Docker or an AWS/GCP cloud VM.

## Starter Files
- `talker.py` (rclpy-based) — publishes to `/robot/heartbeat` or `/sensor/imu` at 200 Hz
- `listener.py` (rclpy-based) — logs new messages it receives
- `toggle_service.py` — provides a `Toggle` service that returns success/failure

## Autograder
There is a lightweight autograder in the repository at `grading/lab1_autograder.py`. It validates the presence of the required files and checks for the presence of typical ROS 2 keywords in the files (e.g., `create_publisher`, `create_service`, `rclpy.init`, `create_timer`). It's a static check for lab submission and does not require ROS 2 to be installed.

### Running the Autograder (local)
1. Create a `submission` directory and copy your package here, e.g., `submission/my_package`.
2. Run the autograder with Python 3:

```bash
python grading/lab1_autograder.py submission/my_package
```

---

If you want, I can also provide runnable Docker templates and an advanced autograder that runs code in ROS 2 containers — tell me whether you prefer the Docker-based grader or a Python static checker first.

