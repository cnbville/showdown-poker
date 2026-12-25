#!/bin/bash
# Runs test commands side by side, at most N at a time, and prints the end of each one's output.
# tools/all.sh N outdir "name|command" ...
n=$1; out=$2; shift 2; mkdir -p "$out"; for job in "$@"; do name=${job%%|*}; cmd=${job#*|}; while [ "$(jobs -rp | wc -l)" -ge "$n" ]; do wait -n; done; ( s=$(date +%s); timeout 170 bash -c "$cmd" > "$out/$name.txt" 2>&1; echo "$name exit $? after $(( $(date +%s) - s ))s" > "$out/$name.end" ) & done; wait
for job in "$@"; do name=${job%%|*}; echo "== $(cat "$out/$name.end")"; tail -n 14 "$out/$name.txt" | cut -c1-420; done
