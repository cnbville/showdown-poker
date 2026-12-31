#!/bin/bash
# Everything that makes Vera, in the right order. all_vera.sh [size of the skin picture]
set -e; P=/tmp/plan/blender/venv/bin/python; M=/tmp/s2/make; S=${1:-1536}
$P -I $M/head.py mesh; $P -I $M/hair.py; ($P -I $M/head.py paint $S) & $P -I $M/clothes.py | tail -1; $P -I $M/pack_vera.py | grep "saved\|no bone"; wait
