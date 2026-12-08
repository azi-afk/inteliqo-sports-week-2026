B='/private/tmp/claude-501/s/830626822600/scratchpad/build3d/'
def patch(f,pairs):
    s=open(B+f).read()
    for o,n in pairs:
        assert s.count(o)==1,(f,o[:80],s.count(o))
        s=s.replace(o,n)
    open(B+f,'w').write(s)
CH_L='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
CH_R='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
MARKUP=('<div id="mc" role="dialog" aria-modal="true" aria-label="Match centre" aria-hidden="true"><div class="mc-in">'
 '<div class="mc-bar"><button class="tb" id="mcBack">← Back to the course</button><span class="t">Match centre</span><span class="mc-sync" id="mcSync"></span></div>'
 '<div class="mc-seg" role="tablist"><button role="tab" data-mv="live">Live &amp; next</button><button role="tab" data-mv="sched">Schedule</button><button role="tab" data-mv="res">Results</button><button role="tab" data-mv="lu">Line-ups</button></div>'
 '<div class="mc-scroll" id="mcBody"></div></div></div>\n'
 '<div id="nav" role="navigation" aria-label="Step through the course"><button id="navP" aria-label="Previous stop">'+CH_L+'<span>Back</span></button>'
 '<div class="nl"><div class="nlt"><small id="navN">01 / 17</small><b id="navT">Start</b></div><div class="nd" id="navD"></div></div>'
 '<button id="navX" aria-label="Next stop"><span>Next</span>'+CH_R+'</button></div>\n')
patch('make.py',[
 ("stdjs=open(B+'build3d/std.js').read()","stdjs=open(B+'build3d/std.js').read()\nmcjs=open(B+'build3d/mc.js').read()"),
 ("pins=''.join(pin.format(c=c) for c in 'abcd')",
  "pins=''.join(pin.format(c=c) for c in 'abcd')\ntabs+='<button class=\"mct\" data-mc=\"live\"><i aria-hidden=\"true\"></i>Matches</button>'\nimport json\nNAVT=json.dumps(['Start','Win your House first','The calendar','Venues','The competitions','Football','Cricket','Badminton','Table Tennis','Chess','Carrom','Snakes & Ladders','Tug of War','Escalation Desk','House Cup','Standings','Finish'])"),
 ('<div id="dossier" aria-hidden="true">', MARKUP+'<div id="dossier" aria-hidden="true">'),
 ('<button class="pill" data-open="cup">How points work</button></div></div>',
  '<button class="pill" data-mc="res">Matches &amp; results</button><button class="pill ghost" data-open="cup">How points work</button></div></div>'),
 ("addEventListener('keydown',e=>{{if(e.key==='Escape'){{map.classList.remove('on');closeD();spClose()}}}});",
  "addEventListener('keydown',e=>{{if(e.key==='Escape'){{map.classList.remove('on');closeD();spClose()}}}});\nconst NAVT={NAVT};\n{mcjs}"),
])
s=open(B+'make.py').read()
import re
s2=re.sub(r'<a class="pill ghost" href="https://claude.ai/artifact/KuGJ1VvZFk2o7GaTaEwjL4"[^>]*>Line-ups &amp; Live ↗</a>','<button class="pill ghost" data-mc="lu">Line-ups &amp; matches</button>',s)
s2=re.sub(r'<a href="https://claude.ai/artifact/KuGJ1VvZFk2o7GaTaEwjL4"[^>]*>Line-ups &amp; Live ↗</a>','<button class="lnk" data-mc="live">Matches &amp; line-ups</button>',s2)
assert s2.count('KuGJ1')==0
open(B+'make.py','w').write(s2)
print('ok')
