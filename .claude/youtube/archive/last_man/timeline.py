import json,numpy as np,soundfile as sf
L=json.load(open('lines.json'));Wd=json.load(open('words.json'))
GAP_IN,GAP_SEC=0.22,0.7
EXTRA={0:0.5,4:0.5,5:0.6,38:1.0,86:0.5,88:0.6,89:0.9,90:0.5}
t=0.35;TL=[];prev=None
for x in L:
    i=x['i']
    if prev is not None and x['sec']!=prev:t+=GAP_SEC-GAP_IN
    d=Wd[str(i)]['dur'] if str(i) in Wd else 3.0
    W=Wd[str(i)]['words'] if str(i) in Wd else [];TL.append({'i':i,'sec':x['sec'],'sp':x['sp'],'text':x['text'],'t0':round(t,3),'t1':round(t+d,3),'words':W})
    t+=d+GAP_IN+EXTRA.get(i,0);prev=x['sec']
T=t+3.0
SR=48000;buf=np.zeros(int(T*SR))
for e in TL:
    import os
    if not os.path.exists(f"clips/{e['i']}.wav"):continue
    a,_=sf.read(f"clips/{e['i']}.wav");s=int(e['t0']*SR);buf[s:s+len(a)]+=a[:len(buf)-s]
sf.write('voice.wav',buf.astype(np.float32),SR)
secs={}
for e in TL:secs.setdefault(e['sec'],[e['t0'],e['t1']]);secs[e['sec']][1]=e['t1']
json.dump({'T':round(T,2),'lines':TL,'secs':secs},open('timeline.json','w'),indent=0)
print('total',round(T,1),'s');[print(k,v) for k,v in secs.items()]
