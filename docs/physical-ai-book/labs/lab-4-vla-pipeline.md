---
title: Lab 4 — VLA Minimal Pipeline
sidebar_label: Lab 4 — VLA
sidebar_position: 13
---

# Lab 4 — Minimal VLA Pipeline: Whisper → LLM → ROS2 → Nav2 → Manipulation

This lab guides you through building a reproducible, testable VLA pipeline with a mocked perception stack and a small LLM-to-ROS plan executor. The intent is to produce a minimal demonstrator that validates the end-to-end flow in simulation.

## Objectives
- Build a ROS 2 package `vla_pipeline` implementing an `LLMPlanExecutor` node (see Chapter IV example).
- Implement mocked action servers for `NAVIGATE_TO`, `IDENTIFY`, `PICK`, and `PLACE`.
- Produce a small sample prompt + plan JSON that an LLM could return and exercise the pipeline end-to-end.
- Add a safety monitor to inspect plan steps and abort unsafe actions.

## Tasks
1. Create `vla_pipeline` ROS 2 package with Python entry points for `llm_plan_executor.py` and `mock_action_servers.py`.
2. Implement a validation module that ensures all JSON plans are schema-compliant before dispatch.
3. Use a simple prompt template and a stubbed LLM (or a local small LLM) that returns the plan JSON. Hardcode a sample plan for testing if an LLM is not available.
4. Create a `safety_monitor` that validates distance-to-humans and joint limit constraints.
5. Record demonstration bag files showing a successful run and a gracefully aborted run where the plan would violate safety constraints.

## Autograder Tests
- Static tests: Ensure required files exist and import the `LLMPlanExecutor` class.
- Integration tests (optional, strongly recommended): A dockerized environment that starts ROS 2, runs the mock action servers, publishes a fixed `plan` topic, and asserts that a `goal_reached` event is logged.

## Submission
1. A README that describes how to run the package and an example plan JSON.
2. One or more recorded bag files showing a successful and a failure run.
3. Unit tests and interface validation for the plan JSON schema.

## Evaluation Rubric
- 40% — Correct plan parsing, validation, and execution lifecycle
- 20% — Safety monitor and correct abort behaviors
- 20% — Reproducible integration test(s) or a Docker runner
- 20% — Documentation and recorded demonstrations

---

This lab is intentionally modular so you can scale from a purely simulated baseline up to a Jetson-based deployment. Build methodically, test thoroughly, and keep an eye on the safety monitor — a servant that obeys must not harm.
