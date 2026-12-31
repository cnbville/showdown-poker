#!/usr/bin/env python3
"""Puts Sol's voice into a folder for the Mac app: the tapes, and the list of what lies where on them. mac/build.py calls it, like the script of the back room ("rooms" in mac/school.json).
How the tapes are made: README.md. python3 voices/build.py [folder=out/voices]"""
import os, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(HERE), 'out', 'voices')
shutil.rmtree(OUT, ignore_errors=True); shutil.copytree(os.path.join(HERE, 'data'), OUT); print(OUT)
