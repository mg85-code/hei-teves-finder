#!/usr/bin/env python3
"""Run after dropping in a new build of index.html/app.js/style.css/data.
Adds integrations.js to index.html if missing. Safe to run repeatedly."""
p='index.html';s=open(p).read()
tag='<script src="integrations.js"></script>'
if tag not in s:
    s=s.replace('</body>',tag+'\n</body>',1);open(p,'w').write(s);print('added')
else: print('already there')
