import json,numpy as np,soundfile as sf
L=json.load(open('lines.json'));Wd=json.load(open('words.json'))
GAP_IN,GAP_SEC=0.22,0.7
EXTRA={8:.4,12:.6,13:1.2,22:.4,28:.5,30:.6,49:.4,55:.6,62:.9,68:1.0,71:.8,79:.6,80:.9}
t=0.35;TL=[];prev=None
for x in L:
    i=x['i']
    if prev is not None and x['sec']!=prev:t+=GAP_SEC-GAP_IN
    d=Wd[str(i)]['dur'];TL.append({'i':i,'sec':x['sec'],'sp':x['sp'],'text':x['text'],'t0':round(t,3),'t1':round(t+d,3),'words':Wd[str(i)]['words']})
    t+=d+GAP_IN+EXTRA.get(i,0);prev=x['sec']
T=t+3.0
SR=48000;buf=np.zeros(int(T*SR))
for e in TL:
    a,_=sf.read(f"clips/{e['i']}.wav");s=int(e['t0']*SR);buf[s:s+len(a)]+=a[:len(buf)-s]
sf.write('voice.wav',buf.astype(np.float32),SR)
secs={}
for e in TL:secs.setdefault(e['sec'],[e['t0'],e['t1']]);secs[e['sec']][1]=e['t1']
json.dump({'T':round(T,2),'lines':TL,'secs':secs},open('timeline.json','w'),indent=0)
print('total',round(T,1),'s');[print(k,v) for k,v in secs.items()]
