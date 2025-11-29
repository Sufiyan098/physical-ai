#!/usr/bin/env python3
"""
Simple static autograder for Lab 1 (ROS 2 talker/listener & service).

This autograder performs minimal static checks on a student's package. It verifies
that certain files exist and that strings commonly found in correct implementations
are present. This is useful for initial automated feedback, but should be combined
with live testing for full grading.

Usage: python grading/lab1_autograder.py /path/to/submission/my_package
"""
import argparse
import os
import sys

EXPECTED_FILES = [
    'talker.py',
    'listener.py',
    'toggle_service.py',
]

EXPECTED_STRINGS = {
    'talker.py': ['create_publisher', 'create_timer', 'pub.publish', 'rclpy.init'],
    'listener.py': ['create_subscription', 'rclpy.init', 'callback'],
    'toggle_service.py': ['create_service', 'rclpy.init', 'def handle_'],
}


def find_files(root):
    files = {}
    for dirpath, _, filenames in os.walk(root):
        for fn in filenames:
            rel = os.path.relpath(os.path.join(dirpath, fn), root)
            files[rel] = os.path.join(dirpath, fn)
    return files


def check_package(pkg_path):
    if not os.path.isdir(pkg_path):
        print(f'Error: {pkg_path} is not a directory', file=sys.stderr)
        return 1

    files = find_files(pkg_path)
    score = 0
    max_score = 100

    # Basic file checks
    file_missing = []
    for f in EXPECTED_FILES:
        found = any(x.endswith(f) for x in files.keys())
        if not found:
            file_missing.append(f)
    if file_missing:
        print('Missing expected files:', file_missing)
        score -= len(file_missing) * 5
    else:
        score += 30

    # String checks
    strings_found = 0
    total_strings = 0
    for f, patterns in EXPECTED_STRINGS.items():
        total_strings += len(patterns)
        # try to find a matching file
        for path in files.values():
            if path.endswith(f):
                txt = open(path, 'r', encoding='utf-8').read()
                for p in patterns:
                    if p in txt:
                        strings_found += 1
                break

    if total_strings > 0:
        pct = int(50 * strings_found / total_strings)
        score += pct

    # Prevent negative score
    if score < 0:
        score = 0
    if score > 100:
        score = 100

    print('Autograder results:')
    print(f'  Approximate score: {score}/100')
    return 0


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('pkg', help='Path to the package directory to check')
    args = parser.parse_args()
    return check_package(args.pkg)


if __name__ == '__main__':
    sys.exit(main())
