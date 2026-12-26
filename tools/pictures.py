"""Takes the pictures out of the log of a run on GitHub's Macs, where the workflow Painted leaves them, and a list of what they show (sheets.txt).
gh api repos/OWNER/REPOSITORY/actions/jobs/JOB/logs | python3 tools/pictures.py FOLDER"""
import base64, os, re, sys
os.makedirs(sys.argv[1], exist_ok=True); name, data, list_ = None, [], []
for line in sys.stdin.buffer.read().decode('utf-8', 'replace').split('\n'):
    line = re.sub(r'^\ufeff?\d{4}-\d\d-\d\dT[\d:.]+Z ', '', line).strip(); start = re.match(r'PICTURE ([\w.-]+)$', line)
    if start: name, data = start[1], []
    elif name and line == 'END':
        with open(os.path.join(sys.argv[1], name), 'wb') as f: f.write(base64.b64decode(''.join(data)))
        print(name); name = None
    elif name: data.append(line)
    elif line.startswith('SHEET '): list_.append(line[6:])
if list_:
    with open(os.path.join(sys.argv[1], 'sheets.txt'), 'w') as f: f.write('\n'.join(list_) + '\n')
