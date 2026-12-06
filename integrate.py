#!/usr/bin/env python3
"""Run after dropping in a new build of index.html/app.js/style.css/data.
Adds integrations.js and feedback.js to index.html if missing. Safe to run repeatedly."""
p='index.html';s=open(p).read();ch=False
for tag in ('<script src="integrations.js"></script>','<script src="feedback.js"></script>','<script src="submit.js"></script>'):
    if tag not in s:
        s=s.replace('</body>',tag+'\n</body>',1);ch=True
if ch: open(p,'w').write(s)
print('updated' if ch else 'already there')
