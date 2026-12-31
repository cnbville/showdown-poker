#!/usr/bin/env python3
"""Puts the sounds of the places into a folder for the Mac app. mac/build.py calls it, like the script of the back room ("rooms" in mac/school.json).
How the sounds are made: README.md. python3 air/build.py [folder=out/air]"""
import os, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(HERE), 'out', 'air')
shutil.rmtree(OUT, ignore_errors=True); shutil.copytree(os.path.join(HERE, 'data'), OUT); print(OUT)
