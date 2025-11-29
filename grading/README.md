# Grading utilities for Physical AI

This directory contains scaffolding and simple autograders used to evaluate lab submissions.

The autograder in `lab1_autograder.py` is intentionally minimal — it performs static checks for existence and likely content.

Usage (local):
```bash
python grading/lab1_autograder.py path/to/submission
```

Note: This autograder does not run ROS 2 code or docker containers; it is static checking only. For live evaluation you can add a docker-based runner.
