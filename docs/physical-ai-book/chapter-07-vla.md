---
title: Chapter VII — Voice, Intent, and Deed (VLA)
sidebar_label: Voice, Intent & Action
sidebar_position: 8
---

import ChapterHeader from '@site/src/components/ChapterHeader';
import AudioPlayer from '@site/src/components/AudioPlayer';

# Chapter VII — Voice, Intent, and Deed (VLA)
<ChapterHeader number="VII" title="Voice, Intent & Action (VLA)" subtitle="LLMs, Whisper and Voice-to-Action" emblem="/img/book-logo.svg"/>
<AudioPlayer src="/audio/chapter-07-vla.mp3" />

<aside class="maxim">To command is to translate thought into action.</aside>

This chapter explores Voice-to-Action, Whisper integration, and LLM-driven planning for robotic action sequences.

### 7.1 LLMs as Policy Sketches — PaLM-E and SayCan
LLMs are not full control policies; they produce plausible plans expressed in the language of intents. PaLM-E and SayCan demonstrate the potential of grounding language models into action spaces with affordance scores: given options, the LLM produces a prioritized list, and the affordance model maps these into feasible, executable actions.

Best practices:
- Restrict outputs to machine-verified schemas (JSON). Do not allow free-form plans to be sent unvalidated to the actuator layer.
- Pair LLM-generated steps with an affordance model or a state evaluator before execution.

### 7.2 Prompting Patterns and Safety Templates
A robust prompt for planning contains:
- A precise capability list (the actions the robot knows),
- Environmental constraints and safety rules, and
- A required output format such as a strict JSON schema or an action sequence language.

Prompt example:

```
You are an assistant that must convert the instruction into a JSON plan. Only output valid JSON following this schema: {"steps":[{"action":"ACTION_NAME","params":{}}]}
Robot capabilities: NAVIGATE_TO, PICK, PLACE, IDENTIFY
Safety constraints: do not approach within 0.8 meters of humans; abort if plan includes direct contact with live power sources.
```

### 7.3 Affordance Models and Plan Prioritization
Affordance models estimate the likelihood that a given action will succeed given the current perception state. The LLM's plan is scored by affordances and re-ranked or pruned before execution. This reduces fragile plans and improves reliability.

### 7.4 Example — Affordance Scoring Sketch

```python
def score_affordance(perception, step):
	# Simple heuristic score based on distance and object visibility
	if step['action'] == 'NAVIGATE_TO':
		return 1.0 - min(1.0, distance_to_point(perception, step['params']['point']) / MAX_RANGE)
	if step['action'] == 'PICK':
		return perception['objects'].get(step['params']['object'], {}).get('confidence', 0.0)
	return 0.5
```

### 7.5 Lab 7.1 — Prompt, Plan, and Validate
1. Build a prompt template and test it against a local or remote LLM. Use stubs to assert that JSON responses match the schema.
2. Implement an affordance scoring module and integrate it into the `LLMPlanExecutor` from Chapter IV.
3. Simulate ASR errors and evaluate the end-to-end success rate with perturbations.

### 7.6 Research Notes
- Read SayCan (2022) for the affordance + LLM hybrid approach and PaLM-E for embodied LLM reasoning.
- Recent work explores: formal verification of LLM plans, adversarial prompt testing, and explainable affordance estimation.

### 7.7 Further Reading
- SayCan: Broad Language Models + Affordance Estimation for Robotics
- PaLM-E: Embodied LLMs for robot perception and planning
- LLM safety and formal verification literature for embedded systems


The promise of Vision-Language-Action (VLA) is to let humans command complex behaviours using intent and natural phrases. In practice, we bridge an LLM and ROS by translating high-level goals into sequences of ROS actions. Safety and constraint handling must be primary: a parsed plan must be validated before being executed, and the robot must be able to refuse unsafe requests.

### Prompting for Planning
An effective prompt to an LLM will include: a description of the robot's capabilities, contextual constraints, and instruction formats for the output (e.g., JSON describing ROS actions with parameters). Example prompt prefix:

```
You are a planning assistant. Translate the natural instruction into a JSON list of ROS2 actions with goal parameters. Only output JSON.
Robot capabilities: NAVIGATE_TO(point), PICK(object), PLACE(point), IDENTIFY(object)
Environment constraints: keep safe distance, do not approach humans closer than 0.8m.
```

### Lab 7.1 — Voice Command to Action
1. Integrate OpenAI Whisper to transcribe voice input into text locally or via available APIs.
2. Send the transcribed text to an LLM (or a mocked local LLM) and parse the JSON action plan.
3. Implement a ROS action to execute the planned sequence and verify in simulation.

## Key Takeaways
- Always validate plans. An LLM-generated plan is a hypothesis that requires validation.
- Use state machines, action servers, and watchdog timers to ensure safe execution.

## Further Reading
- Papers on LLM-augmented robots and safe planning
- Examples from open-source robotics projects that integrate LLMs

## Example — Mermaid Planning Flow
```mermaid
flowchart LR
	Voice --> LLM
	LLM --> Planner
	Planner --> ROS2
	ROS2 --> Actuators
```

This diagram demonstrates a simple flow from voice to action.

